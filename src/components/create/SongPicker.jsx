import { useId, useRef, useState } from "react";
import { Check, Music2, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogPopup,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import FieldRowHeader from "@/components/create/FieldRowHeader";
import SongOption from "@/components/create/SongOption";
import {
  dialogCloseClass,
  dialogSearchClass,
  rowButtonClass,
} from "@/components/create/formStyles";
import useListboxNavigation from "@/hooks/useListboxNavigation";
import useSongSearch from "@/hooks/useSongSearch";

const actionClass =
  "relative mr-2 grid size-8 shrink-0 place-items-center rounded-md text-[#A6AA94] transition-colors after:absolute after:inset-x-0 after:-inset-y-1.5 after:content-[''] hover:bg-white/10 hover:text-[#E9EBDB] disabled:pointer-events-none disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none";

const messageClass = "px-2.5 py-3 text-[13px] text-[#A6AA94]";

export default function SongPicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const searchRef = useRef(null);
  const listboxId = useId();

  const nav = useListboxNavigation();
  const search = useSongSearch({
    activeIndex: nav.activeIndex,
    setActiveIndex: nav.setActiveIndex,
    onSelect: selectSong,
  });

  function optionId(song) {
    return `${listboxId}-${song.videoId}`;
  }

  function handleOpenChange(nextOpen) {
    setOpen(nextOpen);
    if (nextOpen) search.reset();
    else search.invalidate();
  }

  function selectSong(song) {
    onChange(song);
    handleOpenChange(false);
  }

  function removeSong() {
    onChange(null);
    handleOpenChange(false);
  }

  return (
    <FieldRowHeader label="Song" optional>
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogTrigger
          render={
            <Button
              type="button"
              variant="ghost"
              size="sm"
              aria-label={value ? `Song: ${value.title}` : "Add song"}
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
              <span className="max-w-[9rem] truncate" title={value.title}>
                {value.title}
              </span>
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
          <DialogPopup initialFocus={searchRef} className="overflow-hidden p-0">
            <div className="border-b border-[#E9EBDB]/10 transition-colors focus-within:border-[#E9EBDB]/40">
              <div className="flex items-center justify-between pt-3 pr-2 pl-4">
                <DialogTitle className="text-[13px] font-semibold text-[#E9EBDB]">
                  Pick your music
                </DialogTitle>
                <DialogClose aria-label="Close" className={dialogCloseClass}>
                  <X className="size-4" aria-hidden="true" />
                </DialogClose>
              </div>
              <div className="flex items-center">
                <input
                  ref={searchRef}
                  type="text"
                  role="combobox"
                  aria-label="Search a song or paste a link"
                  aria-expanded={search.status === "results"}
                  aria-controls={listboxId}
                  aria-autocomplete="list"
                  aria-activedescendant={
                    search.activeSong ? optionId(search.activeSong) : undefined
                  }
                  autoComplete="off"
                  spellCheck={false}
                  maxLength={200}
                  value={search.query}
                  onChange={search.handleQueryChange}
                  onKeyDown={(event) =>
                    nav.handleKeyDown(event, search.results.length, () => {
                      if (search.activeSong) selectSong(search.activeSong);
                      else void search.handleSubmit();
                    })
                  }
                  placeholder="Search a song or paste a link"
                  className={`${dialogSearchClass} min-w-0 flex-1`}
                />
                <button
                  type="button"
                  aria-label={search.isLink ? "Use this link" : "Search songs"}
                  disabled={search.isLoading || !search.query.trim()}
                  onClick={search.handleSubmit}
                  className={actionClass}
                >
                  {search.isLoading ? (
                    <Spinner className="size-4" />
                  ) : search.isLink ? (
                    <Check className="size-4" />
                  ) : (
                    <Search className="size-4" />
                  )}
                </button>
              </div>
            </div>

            <div
              id={listboxId}
              role="listbox"
              aria-label="Songs"
              className="max-h-[min(11.75rem,60dvh)] overflow-y-auto p-1.5"
            >
              {search.status === "idle" && (
                <p className={messageClass}>
                  {search.isLink
                    ? "Press Enter to use this link."
                    : "Paste a link or press Enter to search."}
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
                  className="px-2.5 py-3 text-[13px] text-[#FF9AA5]"
                >
                  {search.errorCopy[search.errorKind] ??
                    search.errorCopy.request}
                </p>
              )}

              {search.status === "results" &&
                search.results.map((song, index) => (
                  <SongOption
                    key={song.videoId}
                    id={optionId(song)}
                    song={song}
                    isActive={index === nav.activeIndex}
                    isSelected={song.videoId === value?.videoId}
                    onHover={() => nav.setActiveIndex(index)}
                    onSelect={() => selectSong(song)}
                  />
                ))}
            </div>

            <p role="status" className="sr-only">
              {search.statusText}
            </p>

            <div
              className={`flex items-center gap-3 border-t border-[#E9EBDB]/10 px-4 py-2.5 ${
                value ? "justify-between" : "justify-end"
              }`}
            >
              {value && (
                <button
                  type="button"
                  onClick={removeSong}
                  className="relative -my-1 text-xs text-[#A6AA94] transition-colors after:absolute after:inset-x-0 after:-inset-y-1.5 after:content-[''] hover:text-[#FF9AA5] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none"
                >
                  Remove song
                </button>
              )}
              <p className="text-[11px] text-[#A6AA94]">Powered by YouTube</p>
            </div>
          </DialogPopup>
        </DialogPortal>
      </Dialog>
    </FieldRowHeader>
  );
}
