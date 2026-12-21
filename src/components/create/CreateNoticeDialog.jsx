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
        <DialogPopup className="overflow-hidden rounded-xl p-0 [-webkit-text-size-adjust:100%]">
          <div className="px-[clamp(1rem,calc(-0.45rem_+_7.27vw),1.5rem)] pt-[clamp(1rem,calc(-0.45rem_+_7.27vw),1.5rem)] pb-[clamp(1rem,calc(-0.45rem_+_7.27vw),1.5rem)]">
            <DialogTitle className="text-[clamp(0.875rem,calc(0.51rem_+_1.82vw),1rem)] leading-snug font-semibold tracking-[-0.01em] text-[#E9EBDB]">
              Before you write
            </DialogTitle>
            <DialogDescription className="mt-1 text-[clamp(0.6875rem,calc(0.32rem_+_1.82vw),0.8125rem)] leading-normal text-[#A6AA94]">
              A few things to keep in mind.
            </DialogDescription>

            <ul className="mt-[clamp(1rem,calc(0.27rem_+_3.64vw),1.25rem)] space-y-[clamp(0.75rem,calc(0.02rem_+_3.64vw),1rem)]">
              {NOTICES.map(({ icon: Icon, title, body }) => (
                <li
                  key={title}
                  className="flex gap-[clamp(0.625rem,calc(-0.1rem_+_3.64vw),0.875rem)]"
                >
                  <span className="grid size-[clamp(2rem,calc(1.27rem_+_3.64vw),2.25rem)] shrink-0 place-items-center rounded-lg border border-[#E9EBDB]/10 bg-[#E9EBDB]/5 text-[#B9C27E]">
                    <Icon
                      className="size-[clamp(0.875rem,calc(0.51rem_+_1.82vw),1rem)]"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="min-w-0 pt-0.5">
                    <span className="block text-[clamp(0.75rem,calc(0.39rem_+_1.82vw),0.875rem)] leading-snug font-semibold text-[#E9EBDB]">
                      {title}
                    </span>
                    <span className="mt-1 block text-[clamp(0.6875rem,calc(0.32rem_+_1.82vw),0.8125rem)] leading-relaxed text-[#A6AA94]">
                      {body}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-end border-t border-[#E9EBDB]/10 bg-[#1E2115]/60 px-[clamp(1rem,calc(-0.45rem_+_7.27vw),1.5rem)] py-[clamp(0.75rem,calc(0.39rem_+_1.82vw),0.875rem)]">
            <Button
              type="button"
              onClick={() => onOpenChange(false)}
              className="h-10 rounded-lg bg-[#E9EBDB] px-[clamp(1rem,calc(0.27rem_+_3.64vw),1.25rem)] text-[clamp(0.75rem,calc(0.39rem_+_1.82vw),0.875rem)] text-[#1E2115] hover:bg-[#D8DCC4]"
            >
              Got it
            </Button>
          </div>
        </DialogPopup>
      </DialogPortal>
    </Dialog>
  );
}
