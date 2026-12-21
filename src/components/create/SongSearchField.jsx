import { Check } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { SONG_LIMITS } from "@/lib/songs";

export default function SongSearchField({
  inputRef,
  search,
  nav,
  listboxId,
  optionId,
  onSelectSong,
}) {
  return (
    <InputGroup className="h-10 rounded-lg border-[#E9EBDB]/10 bg-[#1E2115] shadow-none transition-colors has-[[data-slot=input-group-control]:focus-visible]:border-[#E9EBDB]/40 has-[[data-slot=input-group-control]:focus-visible]:ring-1 has-[[data-slot=input-group-control]:focus-visible]:ring-[#E9EBDB]/40">
      <InputGroupInput
        ref={inputRef}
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
        enterKeyHint="search"
        maxLength={SONG_LIMITS.maxQueryLength}
        value={search.query}
        onChange={search.handleQueryChange}
        onKeyDown={(event) =>
          nav.handleKeyDown(event, search.results.length, () => {
            if (search.activeSong) onSelectSong(search.activeSong);
            else void search.handleSubmit();
          })
        }
        placeholder="Search or paste a link"
        className="h-full px-3 text-sm text-[#E9EBDB] placeholder:text-[#A6AA94]"
      />
      <InputGroupAddon
        align="inline-end"
        className="h-full shrink-0 self-stretch rounded-r-lg border-l border-[#E9EBDB]/10 bg-[#2F341F] py-0 pr-0"
      >
        <InputGroupButton
          type="button"
          size="sm"
          aria-label={search.isLink ? "Use this link" : "Search songs"}
          disabled={search.isLoading || !search.query.trim()}
          onClick={search.handleSubmit}
          className="h-full min-w-16 rounded-r-lg px-3 text-xs font-medium text-[#E9EBDB] transition-colors hover:bg-[#3A3F2C] hover:text-[#E9EBDB] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none"
        >
          {search.isLoading ? (
            <Spinner className="size-4" />
          ) : search.isLink ? (
            <Check className="size-4" />
          ) : (
            "Search"
          )}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
