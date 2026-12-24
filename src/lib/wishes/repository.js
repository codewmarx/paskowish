import { supabase } from "@/lib/supabase/client";

const WISH_SELECT =
  "id, slug, mode, recipient_name, sender_name, codename, message, theme, song_provider, song_id, song_title, song_artist, song_thumbnail, created_at, wishlist_items(id, item_name, price_note, sort_order)";

function requireClient() {
  if (!supabase) {
    throw new Error("Supabase client is not configured.");
  }
  return supabase;
}

export async function insertWish(row) {
  const client = requireClient();
  const { data, error } = await client
    .from("wishes")
    .insert(row)
    .select(WISH_SELECT)
    .single();

  return { data, error };
}

export async function listWishes({ limit = 100 } = {}) {
  const client = requireClient();
  const { data, error } = await client
    .from("wishes")
    .select(WISH_SELECT)
    .order("created_at", { ascending: false })
    .limit(limit);

  return { data, error };
}

export async function getWishBySlug(slug) {
  const client = requireClient();
  const { data, error } = await client
    .from("wishes")
    .select(WISH_SELECT)
    .eq("slug", slug)
    .maybeSingle();

  return { data, error };
}
