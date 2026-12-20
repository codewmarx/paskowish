import { Check, Search } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { dialogSearchClass } from "@/components/create/formStyles";
import { SONG_LIMITS } from "@/lib/songs";

const actionClass =
  "relative mr-2 grid size-8 shrink-0 place-items-center rounded-md text-[#A6AA94] transition-colors after:absolute after:inset-x-0 after:-inset-y-1.5 after:content-[''] hover:bg-white/10 hover:text-[#E9EBDB] disabled:pointer-events-none disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none";

export default function SongSearchField({
  inputRef,
  search,
  nav,
  listboxId,
  optionId,
  onSelectSong,
}) {
  return (
    <div className="flex items-center">
      <input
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
  );
}
