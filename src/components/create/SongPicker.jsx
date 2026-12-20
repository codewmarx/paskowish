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
import SongDialogFooter from "@/components/create/SongDialogFooter";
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
              size="lg"
              aria-label={value ? `Song: ${selectedSong.title}` : "Add song"}
              className={rowButtonClass}
            />
          }
        >
          {value ? (
            <>
              <img
                src={value.thumbnail}
                alt=""
                className={`shrink-0 rounded-[3px] object-cover ${
                  value.provider === SONG_PROVIDERS.SPOTIFY ? "size-5" : "h-5 w-8"
                }`}
              />
              <span className="max-w-36 truncate" title={value.title}>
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
                <div className="flex items-center gap-2.5">
                  <MusicIcon
                    className="size-[18px] shrink-0 text-[#B9C27E]"
                    aria-hidden="true"
                  />
                  <DialogTitle className="text-[14px] font-semibold tracking-[-0.01em] text-[#E9EBDB]">
                    Pick your music
                  </DialogTitle>
                </div>
                <DialogClose aria-label="Close" className={dialogCloseClass}>
                  <X className="size-4" aria-hidden="true" />
                </DialogClose>
              </div>
              <SongSearchField
                inputRef={searchRef}
                search={search}
                nav={nav}
                listboxId={listboxId}
                optionId={optionId}
                onSelectSong={selectSong}
              />
            </div>

            <SongResults
              listboxId={listboxId}
              search={search}
              nav={nav}
              value={value}
              optionId={optionId}
              onSelectSong={selectSong}
            />
            <SongDialogFooter value={value} onRemove={removeSong} />
          </DialogPopup>
        </DialogPortal>
      </Dialog>
    </FieldRowHeader>
  );
}
