import { useState } from "react";
import {
  hasSeenCreateNotice,
  markCreateNoticeSeen,
} from "@/lib/createNotice";

// Opens the entry guide once per browser session. The draft-restored toast
// defers to it: while the notice owns the load, the toast waits for the next.
export default function useCreateNotice() {
  const [open, setOpen] = useState(() => !hasSeenCreateNotice());

  function handleOpenChange(nextOpen) {
    setOpen(nextOpen);
    if (!nextOpen) markCreateNoticeSeen();
  }

  return { open, onOpenChange: handleOpenChange };
}
