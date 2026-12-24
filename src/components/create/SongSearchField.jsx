import { Search, X } from "lucide-react";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { inputClass } from "@/components/create/formStyles";
import { SONG_LIMITS } from "@/lib/songs";

// Buttonless search field: magnifier at idle, clear X while typing.
// Enter (including the mobile keyboard search key) submits or opens a link.
export default function SongSearchField({
  inputRef,
  search,
  nav,
  listboxId,
  optionId,
  onSelectSong,
  onQueryChange,
  onClear,
}) {
  const hasQuery = search.query.length > 0;

  return (
    <Field orientation="horizontal">
      <div className="relative min-w-0 flex-1">
        {!hasQuery && (
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#A6AA94]"
            aria-hidden="true"
          />
        )}
        <Input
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
          onChange={onQueryChange}
          onKeyDown={(event) =>
            nav.handleKeyDown(event, search.results.length, () => {
              if (search.activeSong) onSelectSong(search.activeSong);
              else void search.handleSubmit();
            })
          }
          placeholder="Search..."
          className={`${inputClass} w-full bg-[#1E2115] text-sm pr-10 transition-[padding] duration-150 ${
            hasQuery ? "pl-4" : "pl-10"
          }`}
        />
        {search.isLoading ? (
          <Spinner
            className="absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[#A6AA94]"
            aria-hidden="true"
          />
        ) : hasQuery ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              onClear();
              inputRef.current?.focus();
            }}
            className="absolute top-1/2 right-1.5 grid size-8 -translate-y-1/2 place-items-center rounded-full text-[#A6AA94] transition-colors hover:bg-white/10 hover:text-[#E9EBDB] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </Field>
  );
}
