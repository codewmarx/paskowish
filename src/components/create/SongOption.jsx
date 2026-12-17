const thumbClass = "h-8 w-14 shrink-0 rounded object-cover";

export default function SongOption({ id, song, isActive, isSelected, onHover, onSelect }) {
  return (
    <button
      id={id}
      type="button"
      role="option"
      aria-selected={isSelected}
      tabIndex={-1}
      onMouseEnter={onHover}
      onClick={onSelect}
      className={`flex w-full cursor-pointer items-center gap-2.5 rounded-md p-1.5 text-left transition-colors ${
        isActive ? "bg-[#3A3F2C] text-[#E9EBDB]" : "text-[#A6AA94]"
      }`}
    >
      <img src={song.thumbnail} alt="" loading="lazy" className={thumbClass} />
      <span className="min-w-0 flex-1">
        <span
          className="block truncate text-[13px] font-medium"
          title={song.title}
        >
          {song.title}
        </span>
        <span
          className="block truncate text-xs text-[#A6AA94]"
          title={song.channel}
        >
          {song.channel}
        </span>
      </span>
    </button>
  );
}
