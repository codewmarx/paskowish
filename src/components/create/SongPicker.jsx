import { useId, useRef, useState } from "react";
import { X } from "lucide-react";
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
import MusicIcon from "@/components/icons/MusicIcon";
import FieldRowHeader from "@/components/create/FieldRowHeader";
import SongResults from "@/components/create/SongResults";
import SongSearchField from "@/components/create/SongSearchField";
import {
  dialogCloseClass,
  rowButtonClass,
} from "@/components/create/formStyles";
import useListboxNavigation from "@/hooks/useListboxNavigation";
import useSongSearch from "@/hooks/useSongSearch";
import { SONG_PROVIDERS, getSongDisplay, getSongKey } from "@/lib/songs";

export default function SongPicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const searchRef = useRef(null);
  const listboxId = useId();
  const selectedSong = value ? getSongDisplay(value) : null;

  const nav = useListboxNavigation();
  const search = useSongSearch({
    activeIndex: nav.activeIndex,
    setActiveIndex: nav.setActiveIndex,
    onSelect: selectSong,
  });

  function optionId(song) {
    return `${listboxId}-${getSongKey(song)}`;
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
  }

  return (
    <FieldRowHeader label="Song" optional>
      <div className="flex min-w-0 items-center gap-1.5">
        <Dialog open={open} onOpenChange={handleOpenChange}>
          <DialogTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                size="lg"
                aria-label={value ? `Song: ${selectedSong.title}` : "Add song"}
                className={`${rowButtonClass} min-w-0 shrink`}
              />
            }
          >
            {value ? (
              <>
                <img
                  src={value.thumbnail}
                  alt=""
                  className={`shrink-0 rounded-[3px] object-cover ${
                    value.provider === SONG_PROVIDERS.SPOTIFY
                      ? "size-5"
                      : "h-5 w-8"
                  }`}
                />
                <span className="min-w-0 max-w-36 truncate" title={value.title}>
                  {selectedSong.title}
                </span>
              </>
            ) : (
              <>
                <MusicIcon className="size-4" aria-hidden="true" />
                Add song
              </>
            )}
          </DialogTrigger>

          <DialogPortal>
            <DialogBackdrop />
            <DialogPopup initialFocus={searchRef} className="overflow-hidden p-0">
              <div className="border-b border-[#E9EBDB]/10 transition-colors">
                <div className="flex items-center justify-between pt-3.5 pr-2 pl-4">
                  <DialogTitle className="text-[14px] font-semibold tracking-[-0.01em] text-[#E9EBDB]">
                    Pick your music
                  </DialogTitle>
                  <DialogClose aria-label="Close" className={dialogCloseClass}>
                    <X className="size-4" aria-hidden="true" />
                  </DialogClose>
                </div>
                <div className="px-4 pt-2.5 pb-3.5">
                  <SongSearchField
                    inputRef={searchRef}
                    search={search}
                    nav={nav}
                    listboxId={listboxId}
                    optionId={optionId}
                    onSelectSong={selectSong}
                  />
                </div>
              </div>

              <SongResults
                listboxId={listboxId}
                search={search}
                nav={nav}
                value={value}
                optionId={optionId}
                onSelectSong={selectSong}
              />
            </DialogPopup>
          </DialogPortal>
        </Dialog>
        {value && (
          <button
            type="button"
            onClick={removeSong}
            aria-label="Remove song"
            title="Remove song"
            className="relative grid size-8 shrink-0 place-items-center rounded-md text-[#A6AA94] transition-colors after:absolute after:-inset-1.5 after:content-[''] hover:bg-[#272B1C] hover:text-[#FF9AA5] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </FieldRowHeader>
  );
}
