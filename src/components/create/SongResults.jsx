import { useEffect, useRef } from "react";
import SongOption from "@/components/create/SongOption";
import { SONG_ERROR, getSongKey } from "@/lib/songs";

const messageClass = "px-2.5 py-3 text-center text-[12px] text-[#A6AA94]";

export default function SongResults({
  listboxId,
  search,
  nav,
  value,
  optionId,
  onSelectSong,
}) {
  const listRef = useRef(null);

  useEffect(() => {
    if (search.status !== "results" || !search.activeSong) return;

    const list = listRef.current;
    const active = document.getElementById(optionId(search.activeSong));
    if (!list || !active) return;

    const listRect = list.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    if (activeRect.top < listRect.top) {
      list.scrollTop += activeRect.top - listRect.top;
    } else if (activeRect.bottom > listRect.bottom) {
      list.scrollTop += activeRect.bottom - listRect.bottom;
    }
  }, [nav.activeIndex, optionId, search.activeSong, search.status]);

  return (
    <>
      <div
        ref={listRef}
        id={listboxId}
        role="listbox"
        aria-label="Songs"
        className={
          search.status === "idle"
            ? "p-1.5"
            : "max-h-[min(18.75rem,60dvh)] overflow-y-auto p-1.5"
        }
      >
        {search.status === "idle" && (
          <p className={messageClass}>
            {search.isLink
              ? "Press Enter to use this link."
              : "Type a song title or artist, then press Search."}
          </p>
        )}

        {search.status === "loading" && (
          <p className={messageClass}>
            {search.isLink ? "Opening link..." : "Searching..."}
          </p>
        )}

        {search.status === "empty" && (
          <p className={messageClass}>No songs found.</p>
        )}

        {search.status === "error" && (
          <p
            role="alert"
            className="px-2.5 py-3 text-center text-[13px] text-[#FF9AA5]"
          >
            {search.errorCopy[search.errorKind] ??
              search.errorCopy[SONG_ERROR.REQUEST]}
          </p>
        )}

        {search.status === "results" &&
          search.results.map((song, index) => (
            <SongOption
              key={getSongKey(song)}
              id={optionId(song)}
              song={song}
              isActive={index === nav.activeIndex}
              isSelected={getSongKey(song) === getSongKey(value)}
              onHover={() => nav.setActiveIndex(index)}
              onSelect={() => onSelectSong(song)}
            />
          ))}
      </div>

      <p role="status" className="sr-only">
        {search.statusText}
      </p>
    </>
  );
}
