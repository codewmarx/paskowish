import { isSupabaseConfigured } from "@/lib/supabase/client";
import { THEMES } from "@/lib/themes";
import { normalizeSong } from "@/lib/songs";
import { validateWish } from "@/lib/wishValidation";
import { mapWishInsert, mapWishRow } from "./mapper";
import {
  getWishBySlug as getWishRowBySlug,
  insertWish,
  listWishes as listWishRows,
} from "./repository";
import { generateSlug } from "./slug";

const SLUG_ATTEMPTS = 5;
const PRICE_PATTERN = /^\d{1,10}$/;

const MESSAGES = {
  config:
    "Wishes are not connected yet. Add your Supabase settings to .env.local and reload.",
  validation: "Check the highlighted fields and try again.",
  create: "Could not save your wish. Check your connection and try again.",
  createSlug: "Could not create a unique wish link. Try again.",
  list: "Could not load wishes. Check your connection and try again.",
  load: "Could not load this wish. Check your connection and try again.",
  notFound:
    "This wish could not be found. The link may be incomplete or the wish is no longer available.",
};

export class WishServiceError extends Error {
  constructor(message, { code = "request", fields = null, cause } = {}) {
    super(message);
    this.name = "WishServiceError";
    this.code = code;
    this.fields = fields;
    if (cause !== undefined) this.cause = cause;
  }
}

function normalizeInput(input = {}) {
  const rawItems = Array.isArray(input.items) ? input.items : [];
  const items = rawItems.map((item) => ({
    id: item.id,
    name: typeof item.name === "string" ? item.name.trim() : "",
    price: item.price == null ? "" : String(item.price).trim(),
  }));
  const song = input.song ? normalizeSong(input.song) : null;

  return {
    mode: input.mode,
    recipient:
      typeof input.recipient === "string" ? input.recipient.trim() : "",
    sender: typeof input.sender === "string" ? input.sender.trim() : "",
    codename:
      typeof input.codename === "string" ? input.codename.trim() : "",
    message: typeof input.message === "string" ? input.message.trim() : "",
    themeKey: input.themeKey,
    items,
    song,
    invalidSong: Boolean(input.song && !song),
  };
}

function validateInput(wish) {
  const errors = validateWish({
    mode: wish.mode,
    recipient: wish.recipient,
    sender: wish.sender,
    message: wish.message,
    items: wish.items,
    song: wish.song,
  });

  if (wish.mode !== "open" && wish.mode !== "secret") {
    errors.mode = "Choose Open or Secret.";
  }

  if (!THEMES.some((theme) => theme.key === wish.themeKey)) {
    errors.themeKey = "Pick a card theme.";
  }

  if (wish.mode === "secret") {
    if (!wish.codename) {
      errors.codename = "Generate a codename first.";
    } else if (wish.codename.length > 40) {
      errors.codename = "Use 40 characters or less for the codename.";
    }
  }

  if (wish.items.length > 1) {
    errors.items = {
      ...(errors.items ?? {}),
      general: "Add one wishlist item at most.",
    };
  }

  wish.items.forEach((item, index) => {
    if (!item.price || PRICE_PATTERN.test(item.price)) return;
    const key = item.id ?? `item-${index}`;
    errors.items = {
      ...(errors.items ?? {}),
      [key]: {
        ...(errors.items?.[key] ?? {}),
        price: "Use up to 10 digits only.",
      },
    };
  });

  if (wish.invalidSong) {
    errors.song = "Pick the song again from the list.";
  }

  return errors;
}

function isSlugCollision(error) {
  if (!error || error.code !== "23505") return false;
  const target = `${error.message ?? ""} ${error.details ?? ""} ${
    error.hint ?? ""
  }`.toLowerCase();
  return target.includes("slug");
}

function requireSupabase() {
  if (!isSupabaseConfigured) {
    throw new WishServiceError(MESSAGES.config, { code: "config" });
  }
}

export async function createWish(input) {
  const wish = normalizeInput(input);
  const errors = validateInput(wish);

  if (Object.keys(errors).length > 0) {
    throw new WishServiceError(MESSAGES.validation, {
      code: "validation",
      fields: errors,
    });
  }

  requireSupabase();

  const payload = {
    ...wish,
    item: wish.items[0]
      ? { name: wish.items[0].name, price: wish.items[0].price }
      : null,
  };

  let lastCollision = null;

  for (let attempt = 0; attempt < SLUG_ATTEMPTS; attempt += 1) {
    const row = mapWishInsert(payload, generateSlug());
    let result;

    try {
      result = await insertWish(row);
    } catch (error) {
      throw new WishServiceError(MESSAGES.create, {
        code: "request",
        cause: error,
      });
    }

    if (!result.error && result.data) {
      return mapWishRow(result.data);
    }

    if (isSlugCollision(result.error)) {
      lastCollision = result.error;
      continue;
    }

    throw new WishServiceError(MESSAGES.create, {
      code: "request",
      cause: result.error ?? new Error("Wish insert returned no data."),
    });
  }

  throw new WishServiceError(MESSAGES.createSlug, {
    code: "request",
    cause: lastCollision,
  });
}

export async function listWishes() {
  requireSupabase();

  let result;
  try {
    result = await listWishRows();
  } catch (error) {
    throw new WishServiceError(MESSAGES.list, {
      code: "request",
      cause: error,
    });
  }

  if (result.error) {
    throw new WishServiceError(MESSAGES.list, {
      code: "request",
      cause: result.error,
    });
  }

  const rows = Array.isArray(result.data) ? result.data : [];
  return rows.map(mapWishRow).filter(Boolean);
}

export async function getWishBySlug(rawSlug) {
  const slug = typeof rawSlug === "string" ? rawSlug.trim() : "";
  if (!slug) {
    throw new WishServiceError(MESSAGES.notFound, { code: "notFound" });
  }

  requireSupabase();

  let result;
  try {
    result = await getWishRowBySlug(slug);
  } catch (error) {
    throw new WishServiceError(MESSAGES.load, {
      code: "request",
      cause: error,
    });
  }

  if (result.error) {
    throw new WishServiceError(MESSAGES.load, {
      code: "request",
      cause: result.error,
    });
  }

  if (!result.data) {
    throw new WishServiceError(MESSAGES.notFound, { code: "notFound" });
  }

  const wish = mapWishRow(result.data);
  if (!wish) {
    throw new WishServiceError(MESSAGES.notFound, { code: "notFound" });
  }

  return wish;
}

export function filterWishesByRecipient(wishes, query) {
  const needle = query.trim().toLowerCase();
  if (!needle) return wishes;

  return wishes.filter((wish) =>
    wish.recipient.toLowerCase().includes(needle),
  );
}
