import { useEffect, useRef } from "react";
import { Gift, Link2, Play, Share2 } from "lucide-react";
import { getTheme } from "@/lib/themes";
import { formatPeso } from "@/lib/format";

function formatCardDate(value) {
  const date = value ? new Date(value) : new Date();
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

const actionClass =
  "grid size-9 shrink-0 place-items-center rounded-lg border-2 border-[#141414] bg-[#FFFBF0]/50 text-[#141414]/80 shadow-[2px_2px_0_#141414]";

const labelClass =
  "w-10 shrink-0 text-[11px] font-semibold tracking-[0.04em] text-[#141414]/70";

const lineClass = "flex items-baseline gap-2 text-[13px] leading-snug";

const valueClass =
  "font-message min-w-0 truncate text-[13px] font-bold tracking-[-0.01em]";

export default function WishCard({
  wish,
  className = "",
  messageScrollable = false,
}) {
  const theme = getTheme(wish.themeKey);
  const recipient = wish.recipient?.trim() ?? "";
  const message = wish.message?.trim() ?? "";
  const hint = wish.hint?.trim() ?? "";
  const item = wish.item?.name?.trim() ? wish.item : null;
  const price = item?.price?.trim() ?? "";
  const song = wish.song?.title ? wish.song : null;
  const isSecret = wish.mode === "secret";
  const from = isSecret
    ? (wish.codename?.trim() ?? "")
    : (wish.sender?.trim() ?? "");

  const messageRef = useRef(null);

  useEffect(() => {
    if (messageScrollable && messageRef.current) {
      messageRef.current.scrollTop = messageRef.current.scrollHeight;
    }
  }, [message, messageScrollable]);

  return (
    <article
      data-impeccable-ignore="hard-offset-shadow"
      className={`flex w-full flex-col rounded-lg border border-[#141414] p-5 text-[#141414] ${
        messageScrollable ? "h-[22rem] lg:h-[26rem]" : "min-h-[18rem]"
      } ${className}`}
      style={{
        backgroundColor: theme.bg,
        boxShadow: `5px 5px 0 ${theme.accent ?? "#141414"}`,
      }}
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <p className={lineClass}>
            <span className={labelClass}>From:</span>
            <span className={valueClass}>
              {from || (
                <span className="font-medium text-[#141414]/80">Your name</span>
              )}
            </span>
          </p>
          <p className={lineClass}>
            <span className={labelClass}>To:</span>
            <span className={valueClass}>
              {recipient || (
                <span className="font-medium text-[#141414]/80">
                  Someone special
                </span>
              )}
            </span>
          </p>
        </div>
        <span
          className={`shrink-0 rounded-full border-2 border-[#141414] px-2 py-0.5 text-[11px] leading-tight font-bold tracking-[0.04em] ${
            isSecret ? "bg-[#141414] text-[#E9EBDB]" : ""
          }`}
          style={isSecret ? undefined : { backgroundColor: theme.bg }}
          aria-hidden="true"
        >
          {isSecret ? "Secret" : "Open"}
        </span>
      </div>

      <p
        ref={messageRef}
        className={`font-message mt-5 font-normal whitespace-pre-wrap text-pretty wrap-break-word text-justify text-[#141414] ${
          message.length > 340
            ? "text-[15px] leading-normal"
            : message.length > 180
              ? "text-sm leading-[1.55]"
              : "text-[16px] leading-[1.6]"
        }${messageScrollable ? " min-h-0 flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" : ""}`}
      >
        {message || (
          <span className="text-[#141414]/70">
            Your message will appear here.
          </span>
        )}
      </p>

      {hint && (
        <p className="mt-2 shrink-0 text-xs leading-snug break-words text-[#141414]/75">
          <span className="font-semibold">Hint:</span> {hint}
        </p>
      )}

      {(item || song) && (
        <div className="mt-4 flex min-w-0 shrink-0 flex-col gap-3">
          {item && (
            <div className="flex min-w-0 items-center justify-between gap-3 rounded-lg border border-[#141414]/20 bg-[#FFFBF0]/40 px-3 py-2">
              <p className="flex min-w-0 items-center gap-1.5">
                <Gift className="size-3 shrink-0" aria-hidden="true" />
                <span className="min-w-0 truncate text-[13px] leading-snug">
                  {item.name}
                </span>
                {item.link && (
                  <Link2
                    className="size-3.5 shrink-0 text-[#141414]/70"
                    aria-hidden="true"
                  />
                )}
              </p>
              {price && (
                <span className="shrink-0 text-[12px] leading-snug font-medium tabular-nums">
                  {formatPeso(price)}
                </span>
              )}
            </div>
          )}

          {song && (
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="grid h-9 w-14 shrink-0 place-items-center rounded-md bg-[#141414] text-[#FFFBF0]">
                <Play className="size-4 fill-current" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span
                  className="block truncate text-[13px] leading-snug font-medium"
                  title={song.title}
                >
                  {song.title}
                </span>
                {song.channel && (
                  <span
                    className="block truncate text-[11px] leading-snug text-[#141414]/70"
                    title={song.channel}
                  >
                    {song.channel}
                  </span>
                )}
              </span>
            </div>
          )}
        </div>
      )}

      <div className="relative mt-auto flex shrink-0 items-center justify-end pt-5">
        <span className="absolute left-1/2 -translate-x-1/2 text-center text-[10px] leading-snug text-[#141414]/70 tabular-nums">
          {formatCardDate(wish.date)}
        </span>
        <div className="flex shrink-0" aria-hidden="true">
          <span className={actionClass}>
            <Share2 className="size-4" />
          </span>
        </div>
      </div>
    </article>
  );
}
