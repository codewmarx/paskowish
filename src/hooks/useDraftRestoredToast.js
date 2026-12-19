import { useEffect } from "react";
import { toast } from "@/components/ui/toast";
import {
  hasShownDraftNotice,
  markDraftNoticeShown,
} from "@/lib/draftNotice";

// Announces a restored draft at most once per browser session.
// Only this toast is gated; any other toast.add() call is untouched.
export default function useDraftRestoredToast(restored) {
  useEffect(() => {
    if (!restored || hasShownDraftNotice()) return;

    // Wait two frames so the sibling Toaster provider has subscribed.
    let inner;
    const outer = window.requestAnimationFrame(() => {
      inner = window.requestAnimationFrame(() => {
        toast.add({
          id: "draft-restored",
          title: "Draft restored",
          description: "Your unfinished wish is right where you left it.",
        });
        markDraftNoticeShown();
      });
    });

    return () => {
      window.cancelAnimationFrame(outer);
      window.cancelAnimationFrame(inner);
    };
  }, [restored]);
}
