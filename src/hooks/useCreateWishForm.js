import { useRef, useState } from "react";
import { toast } from "@/components/ui/toast";
import { generateCodename } from "@/lib/codename";
import { validateWish } from "@/lib/wishValidation";

export default function useCreateWishForm() {
  const [mode, setMode] = useState("open");
  const [recipient, setRecipient] = useState("");
  const [sender, setSender] = useState("");
  const [codename, setCodename] = useState(() => generateCodename());
  const [message, setMessage] = useState("");
  const [hint, setHint] = useState("");
  const [items, setItems] = useState([]);
  const [song, setSong] = useState(null);
  const [themeKey, setThemeKey] = useState("classic");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef(null);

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

  function regenerateCodename() {
    setCodename(generateCodename());
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validateWish({
      mode,
      recipient,
      sender,
      message,
      hint,
      items,
    });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      requestAnimationFrame(() => {
        const invalid = formRef.current?.querySelector('[aria-invalid="true"]');
        if (invalid instanceof HTMLElement) invalid.focus();
      });
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      toast.add({
        title: "Preview only",
        description: "Nothing was posted. The success screen comes next.",
        type: "info",
      });
    }, 600);
  }

  return {
    mode,
    recipient,
    sender,
    codename,
    message,
    hint,
    items,
    song,
    themeKey,
    errors,
    isSubmitting,
    formRef,
    setRecipient,
    setSender,
    setMessage,
    setHint,
    setSong,
    setThemeKey,
    handleModeChange,
    clearError,
    handleItemsChange,
    regenerateCodename,
    handleSubmit,
  };
}
