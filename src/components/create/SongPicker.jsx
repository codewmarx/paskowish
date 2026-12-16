import { useId, useRef, useState } from "react";
import { Check, Music2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBackdrop,
  DialogPopup,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import { rowButtonClass } from "@/components/create/formStyles";
import {
  SongSearchError,
  parseYouTubeId,
  resolveSongLink,
  searchSongs,
} from "@/lib/youtube";

const ERROR_COPY = {
  config: "Song search is unavailable. Paste a YouTube link instead.",
  quota: "Search limit reached. Paste a YouTube link instead.",
  session: "Search limit reached for this visit. Paste a link instead.",
  network: "Could not reach YouTube. Try again.",
  cooldown: "Wait a moment before searching again.",
  request: "Something went wrong. Try again.",
};

const fieldClass =
  "h-12 min-w-0 flex-1 border-0 bg-transparent px-4 text-sm text-[#E9EBDB] outline-none placeholder:text-[#A6AA94]";

const actionClass =
  "mr-2 grid size-8 shrink-0 place-items-center rounded-md text-[#A6AA94] transition-colors hover:bg-white/10 hover:text-[#E9EBDB] disabled:pointer-events-none disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/30 focus-visible:outline-none";

const messageClass = "px-2.5 py-3 text-[13px] text-[#A6AA94]";
const thumbClass = "h-8 w-14 shrink-0 rounded object-cover";

function SongOption({ id, song, isActive, isSelected, onHover, onSelect }) {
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
        <span className="block truncate text-[13px] font-medium">{song.title}</span>
        <span className="block truncate text-xs text-[#A6AA94]">{song.channel}</span>
      </span>
    </button>
  );
}

export default function SongPicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle");
  const [errorKind, setErrorKind] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const requestRef = useRef(0);
  const listboxId = useId();

  const isLoading = status === "loading";
  const isLink = Boolean(parseYouTubeId(query));
  const activeSong = status === "results" ? results[activeIndex] : null;

  function optionId(song) {
    return `${listboxId}-${song.videoId}`;
  }

  function handleOpenChange(nextOpen) {
    setOpen(nextOpen);
    requestRef.current += 1;

    if (!nextOpen) return;

    setQuery("");
    setResults([]);
    setStatus("idle");
    setErrorKind(null);
    setActiveIndex(0);
  }

  function selectSong(song) {
    onChange(song);
    handleOpenChange(false);
  }

  function removeSong() {
    onChange(null);
    handleOpenChange(false);
  }

  async function handleSubmit() {
    const trimmed = query.trim();
    if (!trimmed || isLoading) return;

    const requestId = requestRef.current + 1;
    requestRef.current = requestId;
    setStatus("loading");
    setErrorKind(null);
    setResults([]);

    if (isLink) {
      const song = await resolveSongLink(trimmed);
      if (requestId !== requestRef.current) return;
      selectSong(song);
      return;
    }

    try {
      const found = await searchSongs(trimmed);
      if (requestId !== requestRef.current) return;
      setResults(found);
      setActiveIndex(0);
      setStatus(found.length > 0 ? "results" : "empty");
    } catch (error) {
      if (requestId !== requestRef.current) return;
      setErrorKind(error instanceof SongSearchError ? error.kind : "request");
      setStatus("error");
    }
  }

  function handleQueryChange(event) {
    setQuery(event.target.value);
    requestRef.current += 1;
    setResults([]);
    setStatus("idle");
    setErrorKind(null);
    setActiveIndex(0);
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, Math.max(results.length - 1, 0)));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(Math.max(results.length - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (activeSong) selectSong(activeSong);
      else handleSubmit();
    }
  }

  return (
    <div className="flex items-center justify-between gap-3">
      <p className="text-[13px] font-medium">
        Song <span className="font-normal text-[#A6AA94]">(optional)</span>
      </p>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogTrigger
          render={
            <Button
              type="button"
              variant="ghost"
              size="sm"
              aria-label={value ? `Song: ${value.title}` : "Add a song"}
              className={rowButtonClass}
            />
          }
        >
          {value ? (
            <>
              <img
                src={value.thumbnail}
                alt=""
                className="h-5 w-8 shrink-0 rounded-[3px] object-cover"
              />
              <span className="max-w-[9rem] truncate">{value.title}</span>
            </>
          ) : (
            <>
              <Music2 className="size-4" aria-hidden="true" />
              Add song
            </>
          )}
        </DialogTrigger>

        <DialogPortal>
          <DialogBackdrop />
          <DialogPopup className="overflow-hidden p-0">
            <DialogTitle className="sr-only">Song</DialogTitle>

            <div className="flex items-center border-b border-[#E9EBDB]/10">
              <input
                type="text"
                role="combobox"
                aria-label="Search a song or paste a link"
                aria-expanded={status === "results"}
                aria-controls={listboxId}
                aria-autocomplete="list"
                aria-activedescendant={activeSong ? optionId(activeSong) : undefined}
                autoComplete="off"
                spellCheck={false}
                maxLength={200}
                value={query}
                onChange={handleQueryChange}
                onKeyDown={handleKeyDown}
                placeholder="Search a song or paste a link"
                className={fieldClass}
              />
              <button
                type="button"
                aria-label={isLink ? "Use this link" : "Search songs"}
                disabled={isLoading || !query.trim()}
                onClick={handleSubmit}
                className={actionClass}
              >
                {isLoading ? (
                  <Spinner className="size-4" />
                ) : isLink ? (
                  <Check className="size-4" />
                ) : (
                  <Search className="size-4" />
                )}
              </button>
            </div>

            <div
              id={listboxId}
              role="listbox"
              aria-label="Songs"
              className="max-h-[min(20rem,60dvh)] overflow-y-auto p-1.5"
            >
              {status === "idle" && (
                <p className={messageClass}>
                  {isLink
                    ? "Press Enter to use this link."
                    : "Paste a link or press Enter to search."}
                </p>
              )}

              {status === "loading" && (
                <p className={messageClass}>
                  {isLink ? "Opening link..." : "Searching..."}
                </p>
              )}

              {status === "empty" && <p className={messageClass}>No songs found.</p>}

              {status === "error" && (
                <p role="alert" className="px-2.5 py-3 text-[13px] text-[#FF9AA5]">
                  {ERROR_COPY[errorKind] ?? ERROR_COPY.request}
                </p>
              )}

              {status === "results" &&
                results.map((song, index) => (
                  <SongOption
                    key={song.videoId}
                    id={optionId(song)}
                    song={song}
                    isActive={index === activeIndex}
                    isSelected={song.videoId === value?.videoId}
                    onHover={() => setActiveIndex(index)}
                    onSelect={() => selectSong(song)}
                  />
                ))}
            </div>

            <div
              className={`flex items-center gap-3 border-t border-[#E9EBDB]/10 px-4 py-2.5 ${
                value ? "justify-between" : "justify-end"
              }`}
            >
              {value && (
                <button
                  type="button"
                  onClick={removeSong}
                  className="text-xs text-[#A6AA94] transition-colors hover:text-[#FF9AA5] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/30 focus-visible:outline-none"
                >
                  Remove song
                </button>
              )}
              <p className="text-[11px] text-[#A6AA94]/80">Powered by YouTube</p>
            </div>
          </DialogPopup>
        </DialogPortal>
      </Dialog>
    </div>
  );
}
