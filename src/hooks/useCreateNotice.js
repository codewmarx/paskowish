import { useState } from "react";
import {
  hasSeenCreateNotice,
  markCreateNoticeSeen,
} from "@/lib/createNotice";

// Opens the entry guide once per browser session. The draft-restored toast
// defers to it: while the notice owns the load, the toast waits for the next.
export default function useCreateNotice() {
  const [open, setOpen] = useState(() => !hasSeenCreateNotice());

  // Only the Got it button dismisses: it calls this with no event details.
  // Dialog-internal closes (Esc, outside press, focus-out) carry a reason
  // and are ignored, so the notice stays until explicitly confirmed.
  function handleOpenChange(nextOpen, eventDetails) {
    if (!nextOpen && eventDetails?.reason) return;
    setOpen(nextOpen);
    if (!nextOpen) markCreateNoticeSeen();
  }

  return { open, onOpenChange: handleOpenChange };
}
