import { useId, useRef, useState } from "react";
import { Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogDescription,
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
import useKeyboardViewport from "@/hooks/useKeyboardViewport";
import useListboxNavigation from "@/hooks/useListboxNavigation";
import usePopularArtists from "@/hooks/usePopularArtists";
import useSongSearch from "@/hooks/useSongSearch";
import { SONG_PROVIDERS, getSongDisplay, getSongKey } from "@/lib/songs";

export default function SongPicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [pendingSong, setPendingSong] = useState(null);
  const searchRef = useRef(null);
  const listboxId = useId();
  const selectedSong = value ? getSongDisplay(value) : null;

  const keyboardViewport = useKeyboardViewport(open);
  const nav = useListboxNavigation();
  const popular = usePopularArtists();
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
    if (nextOpen) {
      search.reset();
      setPendingSong(null);
      popular.refresh();
    } else search.invalidate();
  }

  function handleQueryChange(event) {
    search.handleQueryChange(event);
    if (!event.target.value.trim() && search.query) popular.refresh();
  }

  function handleClearSearch() {
    search.clearQuery();
    popular.refresh();
  }

  function handleArtistSelect(name) {
    search.searchArtist(name);
    searchRef.current?.focus();
  }

  // Row clicks and Enter only preview; Done attaches the pending song.
  // Pasted links attach immediately; row clicks preview and Done attaches.
  function selectSong(song) {
    onChange(song);
    handleOpenChange(false);
  }

  function handleDone() {
    if (pendingSong) onChange(pendingSong);
    handleOpenChange(false);
  }

  function handleEnterActive(song) {
    document.getElementById(optionId(song))?.click();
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
                className={`${rowButtonClass} w-[93px] min-w-0 max-w-full shrink`}
              />
            }
          >
            {value ? (
              <>
                <img
                  src={value.thumbnail}
                  alt=""
                  className={`shrink-0 rounded-[3px] object-cover ${
                    value.provider === SONG_PROVIDERS.YOUTUBE
                      ? "h-5 w-8"
                      : "size-5"
                  }`}
                />
                <span
                  className="min-w-0 truncate"
                  title={selectedSong.title}
                >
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
            <DialogPopup
              initialFocus={searchRef}
              className="max-w-lg overflow-hidden p-0 sm:max-w-[30rem]"
              style={
                keyboardViewport
                  ? {
                      top: keyboardViewport.top,
                      maxHeight: keyboardViewport.maxHeight,
                      overflowY: "auto",
                    }
                  : undefined
              }
            >
              <div className="border-b border-[#E9EBDB]/10 transition-colors">
                <div className="flex items-center justify-between pt-3.5 pr-2 pl-4">
                  <DialogTitle className="text-[14px] leading-[1.1] font-semibold tracking-[-0.01em] text-[#E9EBDB]">
                    Pick your music
                  </DialogTitle>
                  <DialogClose aria-label="Close" className={dialogCloseClass}>
                    <X className="size-4" aria-hidden="true" />
                  </DialogClose>
                </div>
                <DialogDescription className="-mt-1.5 px-4 text-xs leading-[1.15] text-[#A6AA94]">
                  Express your heart through a song
                </DialogDescription>
                <div className="px-4 pt-4 pb-3.5">
                  <SongSearchField
                    inputRef={searchRef}
                    search={search}
                    nav={nav}
                    listboxId={listboxId}
                    optionId={optionId}
                    onSelectSong={handleEnterActive}
                    onQueryChange={handleQueryChange}
                    onClear={handleClearSearch}
                  />
                </div>
              </div>

              <SongResults
                listboxId={listboxId}
                search={search}
                nav={nav}
                value={value}
                pendingSong={pendingSong}
                artists={popular.artists}
                optionId={optionId}
                onPendingChange={setPendingSong}
                onSelectArtist={handleArtistSelect}
              />

              {search.status === "results" && (
                <div className="flex justify-end border-t border-[#E9EBDB]/10 bg-[#1E2115]/60 px-4 py-2.5">
                  <Button
                    type="button"
                    onClick={handleDone}
                    className="h-9 rounded-lg bg-[#E9EBDB] px-4 text-[13px] font-medium text-[#1E2115] hover:bg-[#D8DCC4]"
                  >
                    Done
                  </Button>
                </div>
              )}
            </DialogPopup>
          </DialogPortal>
        </Dialog>
        {value && (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={removeSong}
            aria-label="Remove song"
            title="Remove song"
            className="relative -my-1 text-[#E9EBDB]/70 after:absolute after:inset-x-0 after:-inset-y-1.5 after:content-[''] hover:bg-white/10 hover:text-[#E9EBDB]"
          >
            <Trash2 aria-hidden="true" />
          </Button>
        )}
      </div>
    </FieldRowHeader>
  );
}
