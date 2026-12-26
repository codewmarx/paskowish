import { useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBackdrop,
  DialogDescription,
  DialogPopup,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import ResetIcon from "@/components/icons/ResetIcon";

export default function ResetConfirmDialog({ open, onOpenChange, onConfirm }) {
  const keepRef = useRef(null);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogBackdrop />
        <DialogPopup
          initialFocus={keepRef}
          className="overflow-hidden rounded-xl p-0 [-webkit-text-size-adjust:100%]"
        >
          <div className="px-6 pt-7 pb-6 text-center sm:px-7">
            <span
              aria-hidden="true"
              className="mx-auto grid size-12 place-items-center rounded-xl border border-[#E9EBDB]/10 bg-[#1E2115] text-[#FF9AA5]"
            >
              <ResetIcon className="size-5" />
            </span>
            <DialogTitle className="font-display mt-4 text-[22px] leading-tight font-extrabold tracking-[-0.03em] text-[#E9EBDB]">
              Reset this wish?
            </DialogTitle>
            <DialogDescription className="mx-auto mt-2 max-w-[21rem] text-[13px] leading-relaxed text-[#A6AA94]">
              This clears your message, wishlist item, and song. It can&apos;t
              be undone.
            </DialogDescription>
          </div>

          <div className="flex flex-col-reverse gap-2 border-t border-[#E9EBDB]/10 bg-[#1E2115]/60 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-end sm:px-5">
            <Button
              ref={keepRef}
              type="button"
              variant="ghost"
              onClick={() => onOpenChange(false)}
              className="relative h-11 rounded-lg px-4 text-[13px] font-medium text-[#C4C8B4] after:absolute after:inset-x-0 after:-inset-y-0.5 after:content-[''] hover:bg-[#3A3F2C] hover:text-[#E9EBDB] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 sm:h-10"
            >
              Keep writing
            </Button>
            <Button
              type="button"
              onClick={() => {
                onConfirm();
                onOpenChange(false);
              }}
              className="h-11 rounded-lg bg-[#D22B38] px-4 text-[13px] font-semibold text-white hover:bg-[#B92531] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 sm:h-10"
            >
              Reset wish
            </Button>
          </div>
        </DialogPopup>
      </DialogPortal>
    </Dialog>
  );
}
