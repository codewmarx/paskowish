import { useEffect, useRef, useState } from "react";
import { CalendarDays, Check, Gift, Share2 } from "lucide-react";
import WallSong from "@/components/song/WallSong";
import { toast } from "@/components/ui/toast";
import { getTheme } from "@/lib/themes";
import { formatPeso, formatWishDate } from "@/lib/format";

const labelClass =
  "w-10 shrink-0 text-[12px] font-semibold tracking-[0.04em] text-[#141414]/70";

const valueClass =
  "font-message min-w-0 truncate text-[13px] font-bold tracking-[-0.01em]";

// Clipboard API only exists in secure contexts (HTTPS or localhost). On a
// phone over LAN HTTP, fall back to selecting a temporary textarea.
function copyWithSelection(text) {
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.top = "0";
  area.style.left = "0";
  area.style.opacity = "0";
  area.style.pointerEvents = "none";
  document.body.appendChild(area);

  const active = document.activeElement;
  area.focus();
  area.select();
  area.setSelectionRange(0, area.value.length);

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }

  area.remove();
  if (active instanceof HTMLElement) active.focus();
  return copied;
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to the selection-based copy.
    }
  }
  return copyWithSelection(text);
}

// Full wish card shown in the wall modal, including shared /w/:slug links.
export default function WishExpandedCard({
  wish,
  autoPlaySong = true,
  scrollable = false,
  className = "",
}) {
  const theme = getTheme(wish.themeKey);
  const isSecret = wish.mode === "secret";
  const recipient = wish.recipient?.trim() || "Someone special";
  const message = wish.message?.trim() ?? "";
  const item = wish.item?.name?.trim() ? wish.item : null;
  const price = item?.price?.trim() ?? "";
  const song = wish.song?.title ? wish.song : null;
  const from = isSecret
    ? (wish.codename?.trim() || "Secret Santa")
    : (wish.sender?.trim() || "Someone");
  const date = formatWishDate(wish.createdAt);
  const origin =
    typeof window !== "undefined" ? window.location.origin : "";
  const shareUrl = wish.slug && origin ? `${origin}/w/${wish.slug}` : "";
  const hasExtra = Boolean(item || song);

  const [shareState, setShareState] = useState("idle");
  const timerRef = useRef(null);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  function markShared(state) {
    setShareState(state);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (state === "copied") {
      timerRef.current = window.setTimeout(() => setShareState("idle"), 2000);
    }
  }

  async function handleShare() {
    if (!shareUrl) return;

    try {
      const copied = await copyText(shareUrl);
      if (!copied) throw new Error("Copy failed");
      markShared("copied");
      toast.add({
        title: "Link copied",
        description: "The wish link is ready to paste.",
        type: "success",
      });
    } catch {
      markShared("error");
    }
  }

  return (
    <div
      className={`relative flex w-full flex-col overflow-hidden rounded-[14px] border-2 border-[#141414] text-[#141414] ${
        scrollable ? "max-h-[calc(100dvh-2rem)]" : ""
      } ${className}`}
      style={{
        backgroundColor: theme.bg,
        boxShadow: `7px 7px 0 ${theme.accent ?? "#141414"}`,
        "--wall-bg": theme.bg,
      }}
    >
      <div
        className={`px-5 pt-5 pb-5 sm:px-7 sm:pt-6 sm:pb-6 ${
          scrollable
            ? "min-h-0 flex-1 overflow-y-auto [scrollbar-color:rgba(20,20,20,0.35)_transparent] [scrollbar-width:thin]"
            : ""
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <p className="flex items-baseline gap-2 leading-snug">
              <span className={labelClass}>From:</span>
              <span className={valueClass} title={from}>
                {from}
              </span>
            </p>
            <p className="flex items-baseline gap-2 leading-snug">
              <span className={labelClass}>To:</span>
              <span className={valueClass} title={recipient}>
                {recipient}
              </span>
            </p>
          </div>
          <span
            className={`shrink-0 rounded-full border-2 border-[#141414] px-2.5 py-1 text-[11px] leading-tight font-bold tracking-[0.04em] ${
              isSecret ? "bg-[#141414] text-[#E9EBDB]" : ""
            }`}
            style={isSecret ? undefined : { backgroundColor: theme.bg }}
            aria-hidden="true"
          >
            {isSecret ? "Secret" : "Open"}
          </span>
        </div>

        <p className="font-message mt-4 font-normal whitespace-pre-wrap text-pretty text-justify wrap-break-word text-[15px] leading-[1.65] text-[#141414] [text-justify:inter-word] sm:text-base">
          {message}
        </p>

        {hasExtra && (
          <div className="mt-6 flex min-w-0 flex-col gap-3">
            {item && (
              <div className="flex min-w-0 items-center justify-between gap-3 rounded-lg border border-[#141414]/20 bg-[#FFFBF0]/40 px-3 py-2">
                <p className="flex min-w-0 items-center gap-1.5">
                  <Gift className="size-3.5 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 truncate text-[13px] leading-snug">
                    {item.name}
                  </span>
                </p>
                {price && (
                  <span className="shrink-0 text-[12px] leading-snug font-medium tabular-nums">
                    {formatPeso(price)}
                  </span>
                )}
              </div>
            )}

            {song && <WallSong song={song} autoPlay={autoPlaySong} />}
          </div>
        )}

        <div className={`${hasExtra ? "mt-3" : "mt-5"} flex items-center gap-3`}>
          <span className="size-8 shrink-0" aria-hidden="true" />

          <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 text-[11px] leading-snug text-[#141414]/70 tabular-nums">
            <CalendarDays className="size-3.5 shrink-0" aria-hidden="true" />
            <time dateTime={wish.createdAt || undefined}>{date}</time>
          </div>

          <button
            type="button"
            onClick={handleShare}
            disabled={!shareUrl}
            aria-label={
              shareState === "copied" ? "Wish link copied" : "Copy wish link"
            }
            title="Copy wish link"
            className="grid size-8 shrink-0 place-items-center rounded-lg border-2 border-[#141414] bg-[#FFFBF0] text-[#141414] shadow-[2px_2px_0_#141414] transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#141414] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--wall-bg)] focus-visible:outline-none active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            {shareState === "copied" ? (
              <Check className="size-3.5" aria-hidden="true" />
            ) : (
              <Share2 className="size-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        <p role="status" className="sr-only">
          {shareState === "copied"
            ? "Wish link copied to clipboard."
            : shareState === "error"
              ? "Copying the wish link did not work in this browser."
              : ""}
        </p>

        {shareState === "error" && (
          <p
            role="alert"
            className="mt-2 text-right text-xs leading-snug text-[#8F1D2C]"
          >
            Could not copy the wish link.
          </p>
        )}
      </div>
    </div>
  );
}
