import YoutubeIcon from "@/components/icons/YoutubeIcon";

export default function SongDialogFooter({ value, onRemove }) {
  return (
    <div
      className={`flex items-center gap-3 border-t border-[#E9EBDB]/10 px-4 py-2.5 ${
        value ? "justify-between" : "justify-end"
      }`}
    >
      {value && (
        <button
          type="button"
          onClick={onRemove}
          className="relative -my-1 shrink-0 text-xs whitespace-nowrap text-[#A6AA94] transition-colors after:absolute after:inset-x-0 after:-inset-y-1.5 after:content-[''] hover:text-[#FF9AA5] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none"
        >
          Remove song
        </button>
      )}
      <p className="flex items-center gap-1.5 text-[11px] text-[#A6AA94]">
        Powered by YouTube &amp; Spotify
        <YoutubeIcon className="h-3.5 w-auto" aria-hidden="true" />
      </p>
    </div>
  );
}
