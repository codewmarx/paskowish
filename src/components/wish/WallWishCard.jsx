import { CalendarDays } from "lucide-react";
import WallSongPreview from "@/components/song/WallSongPreview";
import { getTheme } from "@/lib/themes";
import { formatWishDate } from "@/lib/format";

// Compact wall card: fixed height so every card aligns, with overflow details
// opening in the expanded modal.
export default function WallWishCard({ wish, onOpen }) {
  const theme = getTheme(wish.themeKey);
  const isSecret = wish.mode === "secret";
  const recipient = wish.recipient?.trim() || "Someone special";
  const message = wish.message?.trim() ?? "";
  const song = wish.song?.title ? wish.song : null;
  const from = isSecret
    ? (wish.codename?.trim() || "Secret Santa")
    : (wish.sender?.trim() || "Someone");
  const date = formatWishDate(wish.createdAt);

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open wish for ${recipient}`}
      className="group flex h-[15.5rem] w-full flex-col overflow-hidden rounded-[10px] border border-[#141414] p-4 text-left text-[#141414] transition-transform duration-150 ease-out hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#E9EBDB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E2115] focus-visible:outline-none active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      style={{
        backgroundColor: theme.bg,
        boxShadow: `4px 4px 0 ${theme.accent ?? "#141414"}`,
      }}
    >
      <span className="flex w-full min-w-0 items-start justify-between gap-3">
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="flex items-baseline gap-1.5 text-[11px] leading-snug">
            <span className="w-8 shrink-0 font-semibold tracking-[0.04em] text-[#141414]/70">
              From:
            </span>
            <span
              className="font-message min-w-0 flex-1 truncate text-[12px] font-bold tracking-[-0.01em]"
              title={from}
            >
              {from}
            </span>
          </span>
          <span className="flex items-baseline gap-1.5 text-[11px] leading-snug">
            <span className="w-8 shrink-0 font-semibold tracking-[0.04em] text-[#141414]/70">
              To:
            </span>
            <span
              className="font-message min-w-0 flex-1 truncate text-[12px] font-bold tracking-[-0.01em]"
              title={recipient}
            >
              {recipient}
            </span>
          </span>
        </span>
        <span
          className={`shrink-0 rounded-full border-2 border-[#141414] px-2 py-0.5 text-[10px] leading-tight font-bold tracking-[0.04em] ${
            isSecret ? "bg-[#141414] text-[#E9EBDB]" : ""
          }`}
          style={isSecret ? undefined : { backgroundColor: theme.bg }}
          aria-hidden="true"
        >
          {isSecret ? "Secret" : "Open"}
        </span>
      </span>

      <span className="font-message mt-3 line-clamp-3 w-full min-w-0 overflow-hidden text-pretty text-justify wrap-break-word whitespace-pre-wrap text-[14px] leading-[1.55] font-normal text-[#141414] [text-justify:inter-word]">
        {message}
      </span>

      <span className="mt-auto flex w-full min-w-0 flex-col gap-3 pt-3">
        {song && (
          <span className="block w-full min-w-0">
            <WallSongPreview song={song} />
          </span>
        )}

        <span className="flex w-full min-w-0 items-center justify-center gap-1.5 text-[10px] leading-snug text-[#141414]/70 tabular-nums">
          <CalendarDays className="size-3 shrink-0" aria-hidden="true" />
          <time dateTime={wish.createdAt || undefined}>{date}</time>
        </span>
      </span>
    </button>
  );
}
