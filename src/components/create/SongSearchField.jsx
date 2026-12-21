import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { inputClass } from "@/components/create/formStyles";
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
    <Field orientation="horizontal" className="gap-2">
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
        onChange={search.handleQueryChange}
        onKeyDown={(event) =>
          nav.handleKeyDown(event, search.results.length, () => {
            if (search.activeSong) onSelectSong(search.activeSong);
            else void search.handleSubmit();
          })
        }
        placeholder="Search or paste a link"
        className={`${inputClass} min-w-0 flex-1 bg-[#1E2115]`}
      />
      <Button
        type="button"
        variant="ghost"
        size="lg"
        aria-label={search.isLink ? "Use this link" : "Search songs"}
        disabled={search.isLoading || !search.query.trim()}
        onClick={search.handleSubmit}
        className="h-10 w-16 shrink-0 rounded-lg border-transparent bg-[#141414] px-0 text-xs font-medium text-[#E9EBDB] shadow-none hover:bg-[#1a1717] hover:text-[#E9EBDB] focus-visible:border-transparent focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none disabled:opacity-40"
      >
        {search.isLoading ? (
          <Spinner className="size-4" />
        ) : search.isLink ? (
          <Check className="size-4" />
        ) : (
          "Search"
        )}
      </Button>
    </Field>
  );
}
