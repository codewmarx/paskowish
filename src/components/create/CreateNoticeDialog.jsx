import { GlobeLock, HeartHandshake, ScrollText } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBackdrop,
  DialogDescription,
  DialogPopup,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";

const NOTICES = [
  {
    icon: HeartHandshake,
    title: "Keep wishes kind",
    body: "Sexual or hateful language is prohibited here.",
  },
  {
    icon: ScrollText,
    title: "Long messages scroll",
    body: "Scroll inside the card preview once your message gets long. Nothing is cut off.",
  },
  {
    icon: GlobeLock,
    title: "Wishes are public",
    body: "Everyone can see your wish. Secret mode shows only your codename.",
  },
];

export default function CreateNoticeDialog({ open, onOpenChange }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} disablePointerDismissal>
      <DialogPortal>
        <DialogBackdrop />
        <DialogPopup className="overflow-hidden rounded-xl p-0">
          <div className="px-5 pt-5 pb-5 sm:px-6 sm:pt-6 sm:pb-6">
            <DialogTitle className="text-base leading-snug font-semibold tracking-[-0.01em] text-[#E9EBDB]">
              Before you write
            </DialogTitle>
            <DialogDescription className="mt-1 text-[13px] leading-normal text-[#A6AA94]">
              A few things to keep in mind.
            </DialogDescription>

            <ul className="mt-5 space-y-4">
              {NOTICES.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex gap-3.5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-[#E9EBDB]/10 bg-[#E9EBDB]/5 text-[#B9C27E]">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 pt-0.5">
                    <span className="block text-sm leading-snug font-semibold text-[#E9EBDB]">
                      {title}
                    </span>
                    <span className="mt-1 block text-[13px] leading-relaxed text-[#A6AA94]">
                      {body}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-end border-t border-[#E9EBDB]/10 bg-[#1E2115]/60 px-5 py-3.5 sm:px-6">
            <Button
              type="button"
              onClick={() => onOpenChange(false)}
              className="h-10 rounded-lg bg-[#E9EBDB] px-5 text-[#1E2115] hover:bg-[#D8DCC4]"
            >
              Got it
            </Button>
          </div>
        </DialogPopup>
      </DialogPortal>
    </Dialog>
  );
}
