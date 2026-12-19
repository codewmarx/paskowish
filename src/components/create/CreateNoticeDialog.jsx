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
    body: "Sexual or hateful language isn't allowed.",
  },
  {
    icon: ScrollText,
    title: "Long messages scroll",
    body: "The card preview shows a window. Your full message is kept.",
  },
  {
    icon: GlobeLock,
    title: "Wishes are public",
    body: "Secret mode posts only your codename, never your name.",
  },
];

export default function CreateNoticeDialog({ open, onOpenChange }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogBackdrop />
        <DialogPopup className="p-5 sm:p-6">
          <DialogTitle className="font-display text-lg leading-tight font-bold tracking-[-0.01em] text-[#E9EBDB]">
            Before you write
          </DialogTitle>
          <DialogDescription className="mt-1.5 text-[13px] leading-normal text-[#A6AA94]">
            A few things to keep in mind.
          </DialogDescription>

          <ul className="mt-5 space-y-4">
            {NOTICES.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-3.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-[#E9EBDB]/10 bg-[#E9EBDB]/5 text-[#B9C27E]">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 pt-0.5">
                  <span className="block text-[13px] leading-snug font-semibold text-[#E9EBDB]">
                    {title}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-[#A6AA94]">
                    {body}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <Button
            type="button"
            onClick={() => onOpenChange(false)}
            className="mt-6 h-10 w-full rounded-lg bg-[#E9EBDB] font-semibold text-[#1E2115] hover:bg-[#D8DCC4]"
          >
            Got it
          </Button>
        </DialogPopup>
      </DialogPortal>
    </Dialog>
  );
}
