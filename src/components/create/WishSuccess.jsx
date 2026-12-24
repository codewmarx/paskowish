import { useRef } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBackdrop,
  DialogDescription,
  DialogPopup,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import GiftMark from "@/components/create/GiftMark";
import { getTheme } from "@/lib/themes";

export default function WishSuccess({ wish, onCancel, onGoToWall }) {
  const wallButtonRef = useRef(null);

  if (!wish) return null;

  const theme = getTheme(wish.themeKey);
  const isSecret = wish.mode === "secret";
  const recipient = wish.recipient?.trim() || "Someone special";
  const displayName = isSecret
    ? (wish.codename?.trim() || "Secret Santa")
    : (wish.sender?.trim() || "Someone");

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onCancel();
      }}
    >
      <DialogPortal>
        <DialogBackdrop />
        <DialogPopup
          initialFocus={wallButtonRef}
          className="max-w-[26rem] overflow-hidden p-0 [-webkit-text-size-adjust:100%]"
        >
          <div className="px-6 pt-7 pb-6 text-center sm:px-7">
            <span
              aria-hidden="true"
              className="relative mx-auto grid size-16 place-items-center rounded-2xl border border-[#B9C27E]/25 bg-[#1E2115] text-[#B9C27E] shadow-[0_0_0_6px_rgba(185,194,126,0.06)]"
            >
              <GiftMark className="size-7" />
              <span className="absolute right-0 bottom-0 grid size-5 translate-x-1/4 translate-y-1/4 place-items-center rounded-full border-2 border-[#272B1C] bg-[#B9C27E] text-[#1E2115]">
                <Check className="size-3" strokeWidth={3} aria-hidden="true" />
              </span>
            </span>

            <p className="mt-5 text-[10px] leading-none font-semibold tracking-[0.18em] text-[#B9C27E] uppercase">
              Published to the wall
            </p>
            <DialogTitle className="font-display mt-2.5 text-[26px] leading-none font-extrabold tracking-[-0.035em] text-[#E9EBDB]">
              Wish created
            </DialogTitle>
            <DialogDescription className="mx-auto mt-2.5 max-w-[21rem] text-[13px] leading-relaxed text-[#A6AA94]">
              Your wish is now live on the public wall.
            </DialogDescription>

            <div className="mx-auto mt-5 flex w-full max-w-[21rem] items-center gap-3 rounded-xl border border-[#E9EBDB]/10 bg-[#1E2115]/70 p-3 text-left">
              <span
                aria-hidden="true"
                className="size-9 shrink-0 rounded-lg border border-[#141414]"
                style={{
                  backgroundColor: theme.bg,
                  boxShadow: `2px 2px 0 ${theme.accent}`,
                }}
              />
              <span className="min-w-0 flex-1">
                <span className="block text-[10px] leading-none font-semibold tracking-[0.14em] text-[#A6AA94] uppercase">
                  To
                </span>
                <span
                  className="mt-1 block truncate text-[13px] leading-snug font-semibold text-[#E9EBDB]"
                  title={recipient}
                >
                  {recipient}
                </span>
                <span
                  className="mt-0.5 block truncate text-[11px] leading-snug text-[#A6AA94]"
                  title={isSecret ? `As ${displayName}` : `From ${displayName}`}
                >
                  {isSecret ? `As ${displayName}` : `From ${displayName}`}
                </span>
              </span>
              <span
                className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] leading-snug font-semibold ${
                  isSecret
                    ? "border-[#E9EBDB]/20 bg-[#E9EBDB] text-[#1E2115]"
                    : "border-[#E9EBDB]/15 bg-transparent text-[#C4C8B4]"
                }`}
              >
                {isSecret ? "Secret" : "Open"}
              </span>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-2 border-t border-[#E9EBDB]/10 bg-[#1E2115]/60 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-end sm:px-5">
            <Button
              type="button"
              variant="ghost"
              onClick={onCancel}
              className="relative h-11 rounded-lg px-4 text-[13px] font-medium text-[#C4C8B4] after:absolute after:inset-x-0 after:-inset-y-0.5 after:content-[''] hover:bg-[#3A3F2C] hover:text-[#E9EBDB] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 sm:h-10"
            >
              Cancel
            </Button>
            <Button
              ref={wallButtonRef}
              type="button"
              onClick={onGoToWall}
              className="h-11 rounded-lg bg-[#E9EBDB] px-4 text-[13px] font-semibold text-[#1E2115] hover:bg-[#D8DCC4] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 sm:h-10"
            >
              Go to wall
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </DialogPopup>
      </DialogPortal>
    </Dialog>
  );
}
