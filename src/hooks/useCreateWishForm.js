import { useEffect, useRef, useState } from "react";
import { generateCodename, stripCodenameNumber } from "@/lib/codename";
import { validateWish } from "@/lib/wishValidation";
import { normalizeSong } from "@/lib/songs";
import { createWish } from "@/lib/wishes";

const DRAFT_KEY = "paskowish.create.draft";

function readDraft() {
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function clearDraft() {
  try {
    window.localStorage.removeItem(DRAFT_KEY);
  } catch {
    // Storage unavailable; nothing to clear.
  }
}

export default function useCreateWishForm() {
  const [draft] = useState(readDraft);
  const [draftSong] = useState(() => normalizeSong(draft?.song));
  const [draftRestored] = useState(() =>
    Boolean(
      draft &&
      (draft.recipient ||
        draft.sender ||
        draft.message ||
        draftSong ||
        draft.items?.length),
    ),
  );
  const [mode, setMode] = useState(draft?.mode ?? "open");
  const [recipient, setRecipient] = useState(draft?.recipient ?? "");
  const [sender, setSender] = useState(
    draft?.mode === "secret" ? "" : (draft?.sender ?? ""),
  );
  const [codename, setCodename] = useState(
    () => stripCodenameNumber(draft?.codename) ?? generateCodename(),
  );
  const [message, setMessage] = useState(draft?.message ?? "");
  const [items, setItems] = useState(draft?.items ?? []);
  const [song, setSongState] = useState(draftSong);
  const [themeKey, setThemeKey] = useState(draft?.themeKey ?? "blue");
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(null);
  const formRef = useRef(null);

  useEffect(() => {
    if (submitted) return;
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(
          DRAFT_KEY,
          JSON.stringify({
            mode,
            recipient,
            sender: mode === "secret" ? "" : sender,
            codename,
            message,
            items,
            song,
            themeKey,
          }),
        );
      } catch {
        // Storage unavailable; the form still works in memory.
      }
    }, 300);
    return () => window.clearTimeout(timer);
  }, [
    mode,
    recipient,
    sender,
    codename,
    message,
    items,
    song,
    themeKey,
    submitted,
  ]);

  function handleModeChange(value) {
    setMode(value);
    setErrors((current) => ({ ...current, sender: undefined }));
  }

  function clearError(key) {
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function handleItemsChange(nextItems) {
    setItems(nextItems);
    setErrors((current) =>
      current.items ? { ...current, items: undefined } : current,
    );
  }

  function setSong(value) {
    setSongState(value ? normalizeSong(value) : null);
  }

  function regenerateCodename() {
    setCodename(generateCodename());
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validateWish({
      mode,
      recipient,
      sender,
      message,
      items,
      song,
    });
    setErrors(nextErrors);
    setSubmitError("");

    if (Object.keys(nextErrors).length > 0) {
      // Two frames so React has committed aria-invalid before querying.
      // scrollIntoView brings the field into view; focus() alone does not,
      // so focus after scrolling.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const invalid = formRef.current?.querySelector(
            '[aria-invalid="true"]',
          );
          if (invalid instanceof HTMLElement) {
            invalid.scrollIntoView({ block: "start" });
            invalid.focus({ preventScroll: true });
          }
        });
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const wish = await createWish({
        mode,
        recipient,
        sender,
        codename,
        message,
        items,
        song,
        themeKey,
      });
      clearDraft();
      setSubmitted(wish);
    } catch (error) {
      if (error?.fields) {
        setErrors((current) => ({ ...current, ...error.fields }));
      }
      setSubmitError(
        error?.message || "Could not save your wish. Try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleSuccessDismiss() {
    clearDraft();
    setSubmitted(null);
    setRecipient("");
    setSender("");
    setMessage("");
    setItems([]);
    setSong(null);
    setErrors({});
    setSubmitError("");
    setCodename(generateCodename());
  }

  function resetDraft() {
    if (isSubmitting) return;
    clearDraft();
    setRecipient("");
    setSender("");
    setMessage("");
    setItems([]);
    setSongState(null);
    setErrors({});
    setSubmitError("");
    setCodename(generateCodename());
    window.requestAnimationFrame(() => {
      formRef.current
        ?.querySelector('input:not([type="radio"]), textarea')
        ?.focus({ preventScroll: true });
    });
  }

  return {
    mode,
    recipient,
    sender,
    codename,
    message,
    items,
    song,
    themeKey,
    errors,
    submitError,
    isSubmitting,
    submitted,
    draftRestored,
    formRef,
    setRecipient,
    setSender,
    setMessage,
    setSong,
    setThemeKey,
    handleModeChange,
    clearError,
    handleItemsChange,
    regenerateCodename,
    handleSubmit,
    handleSuccessDismiss,
    resetDraft,
  };
}
