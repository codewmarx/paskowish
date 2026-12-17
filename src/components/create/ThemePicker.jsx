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
import { THEMES } from "@/lib/themes";
import ThemeSwatch from "@/components/create/ThemeSwatch";
import useListboxNavigation from "@/hooks/useListboxNavigation";
import {
  dialogCloseClass,
  dialogSearchClass,
  rowButtonClass,
} from "@/components/create/formStyles";

export default function ThemePicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const listboxId = useId();
  const searchRef = useRef(null);
  const { activeIndex, setActiveIndex, handleKeyDown } =
    useListboxNavigation();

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

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="sm"
            aria-label={`Card theme: ${current.label}`}
            className={rowButtonClass}
          />
        }
      >
        <ThemeSwatch theme={current} />
        {current.label}
      </DialogTrigger>

      <DialogPortal>
        <DialogBackdrop />
        <DialogPopup initialFocus={searchRef} className="overflow-hidden p-0">
          <div className="border-b border-[#E9EBDB]/10 transition-colors focus-within:border-[#E9EBDB]/40">
            <div className="flex items-center justify-between pt-3 pr-2 pl-4">
              <DialogTitle className="text-[13px] font-semibold text-[#E9EBDB]">
                Card theme
              </DialogTitle>
              <DialogClose aria-label="Close" className={dialogCloseClass}>
                <X className="size-4" aria-hidden="true" />
              </DialogClose>
            </div>
            <input
              ref={searchRef}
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
              onKeyDown={(event) =>
                handleKeyDown(event, filtered.length, () => {
                  if (activeTheme) selectTheme(activeTheme);
                })
              }
              placeholder="Search themes"
              className={dialogSearchClass}
            />
          </div>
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
          <p role="status" className="sr-only">
            {filtered.length === 0
              ? "No themes found."
              : `${filtered.length} ${filtered.length === 1 ? "theme" : "themes"} available`}
          </p>
        </DialogPopup>
      </DialogPortal>
    </Dialog>
  );
}
