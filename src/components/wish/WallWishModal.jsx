import { Snowflake, Sparkles, Star } from "lucide-react";
import {
  Dialog,
  DialogBackdrop,
  DialogDescription,
  DialogPopup,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import WishExpandedCard from "@/components/wish/WishExpandedCard";

const BURST = [
  {
    top: "-0.75rem",
    left: "10%",
    size: 16,
    delay: "60ms",
    duration: "1150ms",
    dx: "-10px",
    dy: "-22px",
    spin: "90deg",
    color: "#FFC300",
    Sprite: Sparkles,
  },
  {
    top: "-0.55rem",
    left: "24%",
    size: 12,
    delay: "140ms",
    duration: "1050ms",
    dx: "-6px",
    dy: "-18px",
    spin: "-80deg",
    color: "#E9EBDB",
    Sprite: Snowflake,
  },
  {
    top: "-0.9rem",
    left: "42%",
    size: 13,
    delay: "40ms",
    duration: "1200ms",
    dx: "0px",
    dy: "-26px",
    spin: "100deg",
    color: "#B9C27E",
    Sprite: Star,
    filled: true,
  },
  {
    top: "-0.6rem",
    left: "60%",
    size: 11,
    delay: "170ms",
    duration: "1000ms",
    dx: "8px",
    dy: "-18px",
    spin: "70deg",
    color: "#E9EBDB",
    Sprite: Snowflake,
  },
  {
    top: "-0.75rem",
    left: "77%",
    size: 15,
    delay: "80ms",
    duration: "1150ms",
    dx: "10px",
    dy: "-22px",
    spin: "-90deg",
    color: "#FFC300",
    Sprite: Sparkles,
  },
  {
    top: "-0.5rem",
    left: "90%",
    size: 12,
    delay: "210ms",
    duration: "1050ms",
    dx: "16px",
    dy: "-14px",
    spin: "100deg",
    color: "#E9EBDB",
    Sprite: Snowflake,
  },
  {
    top: "22%",
    left: "-0.7rem",
    size: 13,
    delay: "160ms",
    duration: "1100ms",
    dx: "-20px",
    dy: "-8px",
    spin: "-70deg",
    color: "#E63946",
    Sprite: Star,
    filled: true,
  },
  {
    top: "52%",
    left: "-0.6rem",
    size: 12,
    delay: "100ms",
    duration: "1150ms",
    dx: "-24px",
    dy: "4px",
    spin: "80deg",
    color: "#FFC300",
    Sprite: Sparkles,
  },
  {
    top: "78%",
    left: "-0.55rem",
    size: 11,
    delay: "230ms",
    duration: "1000ms",
    dx: "-18px",
    dy: "14px",
    spin: "-90deg",
    color: "#E9EBDB",
    Sprite: Snowflake,
  },
  {
    top: "18%",
    left: "calc(100% - 0.55rem)",
    size: 12,
    delay: "150ms",
    duration: "1100ms",
    dx: "20px",
    dy: "-10px",
    spin: "80deg",
    color: "#B9C27E",
    Sprite: Star,
    filled: true,
  },
  {
    top: "46%",
    left: "calc(100% - 0.5rem)",
    size: 13,
    delay: "90ms",
    duration: "1150ms",
    dx: "22px",
    dy: "2px",
    spin: "-80deg",
    color: "#FFC300",
    Sprite: Sparkles,
  },
  {
    top: "72%",
    left: "calc(100% - 0.6rem)",
    size: 12,
    delay: "200ms",
    duration: "1050ms",
    dx: "20px",
    dy: "12px",
    spin: "90deg",
    color: "#E9EBDB",
    Sprite: Snowflake,
  },
  {
    top: "calc(100% - 0.45rem)",
    left: "18%",
    size: 12,
    delay: "220ms",
    duration: "1000ms",
    dx: "-8px",
    dy: "20px",
    spin: "80deg",
    color: "#E63946",
    Sprite: Star,
    filled: true,
  },
  {
    top: "calc(100% - 0.5rem)",
    left: "38%",
    size: 13,
    delay: "130ms",
    duration: "1100ms",
    dx: "-4px",
    dy: "22px",
    spin: "-90deg",
    color: "#FFC300",
    Sprite: Sparkles,
  },
  {
    top: "calc(100% - 0.5rem)",
    left: "62%",
    size: 11,
    delay: "190ms",
    duration: "1050ms",
    dx: "6px",
    dy: "20px",
    spin: "70deg",
    color: "#E9EBDB",
    Sprite: Snowflake,
  },
  {
    top: "calc(100% - 0.6rem)",
    left: "82%",
    size: 14,
    delay: "110ms",
    duration: "1150ms",
    dx: "10px",
    dy: "18px",
    spin: "-100deg",
    color: "#B9C27E",
    Sprite: Star,
    filled: true,
  },
  {
    top: "-0.1rem",
    left: "33%",
    size: 5,
    delay: "180ms",
    duration: "1000ms",
    dx: "-12px",
    dy: "-16px",
    color: "#FFC300",
    dot: true,
  },
  {
    top: "32%",
    left: "calc(100% - 0.1rem)",
    size: 4,
    delay: "120ms",
    duration: "950ms",
    dx: "18px",
    dy: "-6px",
    color: "#E63946",
    dot: true,
  },
  {
    top: "calc(100% - 0.15rem)",
    left: "50%",
    size: 5,
    delay: "240ms",
    duration: "1000ms",
    dx: "2px",
    dy: "16px",
    color: "#FFC300",
    dot: true,
  },
  {
    top: "64%",
    left: "-0.25rem",
    size: 4,
    delay: "200ms",
    duration: "950ms",
    dx: "-18px",
    dy: "8px",
    color: "#E9EBDB",
    dot: true,
  },
];

function ModalBurst() {
  return (
    <div
      aria-hidden="true"
      className="wall-modal-burst pointer-events-none absolute inset-0 z-30"
    >
      {BURST.map((flake, index) => {
        const Icon = flake.Sprite;
        return (
          <span
            key={`${flake.left}-${flake.top}-${index}`}
            className="wall-modal-flake absolute"
            style={{
              top: flake.top,
              left: flake.left,
              color: flake.color,
              "--wall-dx": flake.dx,
              "--wall-dy": flake.dy,
              "--wall-spin": flake.spin ?? "0deg",
              "--wall-delay": flake.delay,
              "--wall-duration": flake.duration,
            }}
          >
            {flake.dot ? (
              <span
                className="block rounded-full bg-current"
                style={{ width: flake.size, height: flake.size }}
              />
            ) : (
              <Icon
                style={{ width: flake.size, height: flake.size }}
                strokeWidth={flake.filled ? 0.5 : 2}
                fill={flake.filled ? "currentColor" : "none"}
              />
            )}
          </span>
        );
      })}
    </div>
  );
}

const NARROW_CHARS_PER_LINE = 50;
const WIDE_MESSAGE_LINES = 4;

function isLongMessage(message) {
  const text = message?.trim() ?? "";
  if (!text) return false;
  const lines = text.split(/\r?\n/).reduce((total, line) => {
    const length = line.trim().length;
    return total + Math.max(1, Math.ceil(length / NARROW_CHARS_PER_LINE));
  }, 0);
  return lines > WIDE_MESSAGE_LINES;
}

export default function WallWishModal({ wish, onOpenChange }) {
  if (!wish) return null;

  const wide = isLongMessage(wish.message);
  const recipient = wish.recipient?.trim() || "Someone special";
  const isSecret = wish.mode === "secret";
  const from = isSecret
    ? (wish.codename?.trim() || "Secret Santa")
    : (wish.sender?.trim() || "Someone");

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogBackdrop className="bg-black/55" />
        <DialogPopup
          className={`inset-0 m-auto h-fit w-[calc(100%-1.5rem)] max-w-[34rem] translate-none rounded-none border-0 bg-transparent p-0 text-[#141414] shadow-none ${
            wide ? "lg:max-w-[48rem]" : ""
          }`}
        >
          <DialogTitle className="sr-only">Wish for {recipient}</DialogTitle>
          <DialogDescription className="sr-only">
            From {from}. Press Escape or click outside to close.
          </DialogDescription>

          <div className="relative">
            <span
              aria-hidden="true"
              className="wall-modal-halo pointer-events-none absolute -inset-1.5 rounded-[18px] border-2 border-[#FFC300]/70"
            />
            <ModalBurst />

            <div className="wall-modal-card-in relative z-20">
              <WishExpandedCard key={wish.id} wish={wish} scrollable />
            </div>
          </div>
        </DialogPopup>
      </DialogPortal>
    </Dialog>
  );
}
