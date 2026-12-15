import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBackdrop,
  DialogPopup,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { THEMES } from "@/lib/themes";

function ThemeSwatch({ theme }) {
  return (
    <span
      className="inline-flex h-5 shrink-0 items-center gap-[3px] rounded-full border border-[#E9EBDB]/25 bg-[#1E2115] px-1.5"
      aria-hidden="true"
    >
      {theme.swatches.map((color) => (
        <span
          key={color}
          className="size-2.5 rounded-full ring-1 ring-[#E9EBDB]/15"
          style={{ backgroundColor: color }}
        />
      ))}
    </span>
  );
}

export default function ThemePicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const listboxId = useId();

  const current = THEMES.find((theme) => theme.key === value) ?? THEMES[0];
  const needle = query.trim().toLowerCase();
  const filtered = needle
    ? THEMES.filter((theme) => theme.label.toLowerCase().includes(needle))
    : THEMES;
  const activeTheme = filtered[activeIndex];

  function optionId(theme) {
    return `${listboxId}-${theme.key}`;
  }

  function handleOpenChange(nextOpen) {
    setOpen(nextOpen);
    if (nextOpen) {
      setQuery("");
      const index = THEMES.findIndex((theme) => theme.key === value);
      setActiveIndex(index >= 0 ? index : 0);
    }
  }

  function selectTheme(theme) {
    onChange(theme.key);
    setOpen(false);
  }

  function handleQueryChange(event) {
    setQuery(event.target.value);
    setActiveIndex(0);
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) =>
        Math.min(index + 1, Math.max(filtered.length - 1, 0)),
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(Math.max(filtered.length - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (activeTheme) selectTheme(activeTheme);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            aria-label={`Card theme: ${current.label}`}
            className="-my-1.5 h-10 shrink-0 gap-2 rounded-lg bg-[#272B1C] px-2.5 text-[13px] font-normal text-[#E9EBDB] hover:bg-[#2E3322] hover:text-[#E9EBDB] aria-expanded:bg-[#2E3322] aria-expanded:text-[#E9EBDB] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/30"
          />
        }
      >
        <ThemeSwatch theme={current} />
        {current.label}
      </DialogTrigger>

      <DialogPortal>
        <DialogBackdrop />
        <DialogPopup className="overflow-hidden p-0">
          <DialogTitle className="sr-only">Card theme</DialogTitle>
          <input
            type="text"
            role="combobox"
            aria-label="Search themes"
            aria-expanded="true"
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-activedescendant={
              activeTheme ? optionId(activeTheme) : undefined
            }
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={handleQueryChange}
            onKeyDown={handleKeyDown}
            placeholder="Search Theme..."
            className="h-12 w-full border-0 border-b border-[#E9EBDB]/10 bg-transparent px-4 text-sm text-[#E9EBDB] outline-none placeholder:text-[#A6AA94]"
          />
          <div
            id={listboxId}
            role="listbox"
            aria-label="Themes"
            className="max-h-[min(20rem,60dvh)] overflow-y-auto p-1.5"
          >
            {filtered.length === 0 ? (
              <p className="px-2.5 py-3 text-[13px] text-[#A6AA94]">
                No themes found.
              </p>
            ) : (
              filtered.map((theme, index) => {
                const isActive = index === activeIndex;
                const isSelected = theme.key === value;

                return (
                  <button
                    key={theme.key}
                    id={optionId(theme)}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    tabIndex={-1}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => selectTheme(theme)}
                    className={`flex h-10 w-full cursor-pointer items-center justify-between gap-3 rounded-md px-2.5 text-left text-[13px] transition-colors ${
                      isActive
                        ? "bg-[#3A3F2C] font-medium text-[#E9EBDB]"
                        : "text-[#A6AA94]"
                    }`}
                  >
                    <span>{theme.label}</span>
                    <ThemeSwatch theme={theme} />
                  </button>
                );
              })
            )}
          </div>
        </DialogPopup>
      </DialogPortal>
    </Dialog>
  );
}
