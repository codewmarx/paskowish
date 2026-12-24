import { useCallback, useEffect, useRef, useState } from "react";
import PopularArtists from "@/components/create/PopularArtists";
import SongOption from "@/components/create/SongOption";
import SongPreviewPanel from "@/components/create/SongPreviewPanel";
import {
  SONG_ERROR,
  SONG_PROVIDERS,
  canPreviewSong,
  getSongKey,
  resolveSongPreview,
} from "@/lib/songs";

const messageClass = "px-2.5 py-3 text-center text-[12px] text-[#A6AA94]";

export default function SongResults({
  listboxId,
  search,
  nav,
  value,
  pendingSong,
  artists,
  optionId,
  onPendingChange,
  onSelectArtist,
}) {
  const listRef = useRef(null);
  const previewRequestRef = useRef(0);
  const [preview, setPreview] = useState(null);
  // Tie the open preview to this exact result list so a new query or a fresh
  // search closes it without an extra reset effect.
  const previewKey =
    preview && preview.results === search.results ? preview.songKey : null;
  const previewSong = previewKey
    ? (search.results.find((song) => getSongKey(song) === previewKey) ?? null)
    : null;
  const isApplePreview =
    previewSong?.provider === SONG_PROVIDERS.ITUNES;
  const selectedKey = getSongKey(pendingSong ?? value);

  // Ignore late preview resolutions after unmount (dialog closed).
  useEffect(
    () => () => {
      previewRequestRef.current += 1;
    },
    [],
  );

  function togglePreview(song, index) {
    const songKey = getSongKey(song);
    nav.setActiveIndex(index);

    if (previewKey === songKey) {
      previewRequestRef.current += 1;
      setPreview(null);
      return;
    }

    const requestId = previewRequestRef.current + 1;
    previewRequestRef.current = requestId;
    const results = search.results;
    setPreview({ results, songKey, status: "loading", descriptor: null });
    // Starting a preview also marks the song pending; Done attaches it.
    onPendingChange?.(song);

    resolveSongPreview(song)
      .then((descriptor) => {
        if (previewRequestRef.current !== requestId) return;
        setPreview(
          descriptor
            ? { results, songKey, status: "ready", descriptor }
            : { results, songKey, status: "error", descriptor: null },
        );
      })
      .catch(() => {
        if (previewRequestRef.current !== requestId) return;
        setPreview({ results, songKey, status: "error", descriptor: null });
      });
  }

  const scrollActiveIntoView = useCallback(() => {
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
  }, [optionId, search.activeSong, search.status]);

  // Keep the keyboard/mouse-active row visible while browsing the list.
  useEffect(() => {
    scrollActiveIntoView();
  }, [nav.activeIndex, scrollActiveIntoView]);

  // YouTube embeds expand in-row, so opening one scrolls its row into view.
  // Apple previews play in the pinned panel instead; the list stays put.
  useEffect(() => {
    if (previewKey && !isApplePreview) scrollActiveIntoView();
  }, [previewKey, isApplePreview, scrollActiveIntoView]);

  return (
    <>
      {isApplePreview && previewSong && (
        <SongPreviewPanel
          key={previewKey}
          id={`${optionId(previewSong)}-preview`}
          song={previewSong}
          status={preview.status}
          descriptor={preview.descriptor}
        />
      )}
      {search.providerNotice && (
        <p className="px-4 pt-2.5 text-xs leading-snug text-[#A6AA94]">
          {search.providerNotice}
        </p>
      )}
      <div
        ref={listRef}
        id={listboxId}
        role={search.status === "idle" ? undefined : "listbox"}
        aria-label={search.status === "idle" ? undefined : "Songs"}
        className={
          search.status === "idle"
            ? "p-1.5"
            : "max-h-[min(18.75rem,60dvh)] overflow-y-auto p-1.5"
        }
      >
        {search.status === "idle" && (
          <>
            <p className={messageClass}>
              {search.isLink
                ? "Press Enter to use this link."
                : "Type a song title or artist, then press Enter to search."}
            </p>
            {!search.query && artists.length > 0 && (
              <PopularArtists artists={artists} onSelect={onSelectArtist} />
            )}
          </>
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
          search.results.map((song, index) => {
            const songKey = getSongKey(song);
            const isPreviewSong = songKey === previewKey;
            return (
              <SongOption
                key={songKey}
                id={optionId(song)}
                song={song}
                isActive={index === nav.activeIndex}
                isSelected={songKey === selectedKey}
                canPreview={canPreviewSong(song)}
                isPreviewing={isPreviewSong}
                previewStatus={isPreviewSong ? preview.status : null}
                previewDescriptor={isPreviewSong ? preview.descriptor : null}
                onHover={() => nav.setActiveIndex(index)}
                onSelect={() => togglePreview(song, index)}
                onTogglePreview={() => togglePreview(song, index)}
              />
            );
          })}
      </div>

      <p role="status" className="sr-only">
        {search.statusText}
      </p>
    </>
  );
}
