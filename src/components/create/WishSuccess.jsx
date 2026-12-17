import { useEffect, useRef, useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import GiftMark from "@/components/create/GiftMark";

export default function WishSuccess({ wish, onCreateAnother }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const headingRef = useRef(null);
  const canShare = typeof navigator !== "undefined" && Boolean(navigator.share);

  const displayName = wish.mode === "secret" ? wish.codename : wish.sender;
  const wishText = `${wish.message}\n\nFrom ${displayName}`;

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(wishText);
      setCopied(true);
      setCopyError(false);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyError(true);
    }
  }

  async function handleShare() {
    try {
      await navigator.share({
        title: `A Christmas wish for ${wish.recipient}`,
        text: wishText,
      });
    } catch {
      // Share dismissed or unsupported.
    }
  }

  return (
    <div className="mt-8 flex flex-1 flex-col items-center justify-center pb-10 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-[#272B1C] text-[#B9C27E]">
        <GiftMark className="size-6" />
      </span>

      <h2
        ref={headingRef}
        tabIndex={-1}
        className="font-display mt-5 text-xl font-bold tracking-tight outline-none"
      >
        Your wish is sealed.
      </h2>

      <p className="mt-2 max-w-xs text-[13px] leading-normal text-[#A6AA94]">
        {wish.mode === "secret"
          ? "It will be posted on the public wall as "
          : "It will be posted on the public wall, from "}
        <span className="font-medium text-[#E9EBDB]">{displayName}</span>.
      </p>

      <div className="mt-6 flex w-full max-w-xs flex-col gap-2">
        <p role="status" className="sr-only">
          {copied
            ? "Wish copied to clipboard."
            : copyError
              ? "Copying did not work in this browser."
              : ""}
        </p>
        <Button
          type="button"
          onClick={handleCopy}
          className="relative h-10 rounded-lg bg-[#D22B38] text-white after:absolute after:inset-x-0 after:-inset-y-0.5 after:content-[''] hover:bg-[#BE2530]"
        >
          {copied ? <Check /> : <Copy />}
          {copied ? "Copied" : "Copy wish"}
        </Button>

        {canShare && (
          <Button
            type="button"
            variant="outline"
            onClick={handleShare}
            className="relative h-10 rounded-lg border-[#3A3F2C] bg-transparent text-[#E9EBDB] after:absolute after:inset-x-0 after:-inset-y-0.5 after:content-[''] hover:bg-[#272B1C] hover:text-[#E9EBDB]"
          >
            <Share2 />
            Share
          </Button>
        )}

        <Button
          type="button"
          variant="ghost"
          onClick={onCreateAnother}
          className="relative h-10 rounded-lg text-[#A6AA94] after:absolute after:inset-x-0 after:-inset-y-0.5 after:content-[''] hover:bg-[#272B1C] hover:text-[#E9EBDB]"
        >
          Create another
        </Button>

        {copyError && (
          <p className="text-xs leading-snug text-[#FF9AA5]">
            Copying did not work in this browser.
            {canShare ? " Try Share instead." : ""}
          </p>
        )}
      </div>
    </div>
  );
}
