import { Play, Square } from "lucide-react";
import { SONG_PROVIDERS } from "@/lib/songs";

const thumbClass = "h-8 w-14 shrink-0 rounded object-cover";

export default function SongOption({
  id,
  song,
  isActive,
  isSelected,
  canPreview = false,
  isPreviewing = false,
  previewStatus = null,
  previewDescriptor = null,
  onHover,
  onSelect,
  onTogglePreview,
}) {
  const previewId = `${id}-preview`;
  const isYouTube = song.provider === SONG_PROVIDERS.YOUTUBE;
  const isItunes = song.provider === SONG_PROVIDERS.ITUNES;
  const previewButtonClass = `relative flex h-8 min-w-8 shrink-0 items-center justify-center gap-1 rounded-md px-2 text-[11px] font-medium transition-colors focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none ${
    isPreviewing
      ? "bg-[#141414] text-[#E9EBDB] hover:bg-[#1F1F1F]"
      : `${isActive ? "text-[#D8DCC4]" : "text-[#A6AA94]"} hover:bg-white/10 hover:text-[#E9EBDB]`
  }`;

  return (
    <div
      id={id}
      role="option"
      aria-selected={isSelected}
      tabIndex={-1}
      onMouseEnter={onHover}
      onClick={onSelect}
      className={`w-full cursor-pointer rounded-md p-1.5 text-left transition-colors ${
        isActive ? "bg-[#3A3F2C] text-[#E9EBDB]" : "text-[#A6AA94]"
      }`}
    >
      <div className="flex items-center gap-2.5">
        <img
          src={song.thumbnail}
          alt=""
          loading="lazy"
          className={
            isYouTube ? thumbClass : "size-8 shrink-0 rounded object-cover"
          }
        />
        <span className="min-w-0 flex-1">
          <span
            className="block truncate text-[13px] font-medium"
            title={song.title}
          >
            {song.title}
          </span>
          <span
            className="block truncate text-xs text-[#A6AA94]"
            title={song.artist}
          >
            {song.artist}
          </span>
        </span>
        {isSelected && <span className="sr-only">Selected</span>}
        {canPreview && (
          <button
            type="button"
            tabIndex={isActive ? 0 : -1}
            aria-label={
              isPreviewing
                ? `Stop preview: ${song.title}`
                : `Preview: ${song.title}`
            }
            aria-expanded={isPreviewing}
            aria-controls={isPreviewing ? previewId : undefined}
            onClick={(event) => {
              event.stopPropagation();
              onTogglePreview();
            }}
            className={previewButtonClass}
          >
            {isPreviewing ? (
              <Square className="size-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <Play className="size-3.5 shrink-0" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {isPreviewing ? "Stop" : "Preview"}
            </span>
          </button>
        )}
      </div>

      {/* YouTube embeds expand in-row; iTunes audio plays in the pinned panel. */}
      {isPreviewing && !isItunes && (
        <div
          id={previewId}
          onClick={(event) => event.stopPropagation()}
          className="mt-2 flex justify-center border-t border-[#E9EBDB]/10 pt-2"
        >
          {previewStatus === "loading" && (
            <p className="text-xs text-[#A6AA94]">Loading preview…</p>
          )}
          {previewStatus === "error" && (
            <p className="text-xs text-[#FF9AA5]">Preview unavailable.</p>
          )}
          {previewStatus === "ready" && previewDescriptor?.kind === "embed" && (
            <div className="relative aspect-video w-full max-w-xs overflow-hidden rounded-lg bg-black">
              <iframe
                src={previewDescriptor.src}
                title={`Preview: ${song.title}`}
                width="320"
                height="180"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
