import { useState } from "react";
import {
  ChevronRight,
  Compass,
  Home as HomeIcon,
  ListOrdered,
  Menu,
  Snowflake,
  Sparkles,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

const navClass =
  "text-sm font-semibold text-[#E9EBDB]/75 transition-colors hover:text-[#E9EBDB]";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-[#E9EBDB]/10 bg-[#1E2115] text-[#E9EBDB]">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid size-9 -rotate-3 place-items-center rounded-lg bg-[#272B1C] text-[#FFC300]">
            <Snowflake className="size-5" aria-hidden="true" />
          </span>
          <span className="font-display text-base font-bold tracking-tight text-[#FFC300]">
            paskowish
          </span>
        </Link>

        <nav
          className="hidden items-center gap-4 sm:gap-6 md:flex"
          aria-label="Primary"
        >
          <Link to="/" className={navClass}>
            Home
          </Link>
          <Link to="/wall" className={navClass}>
            Browse
          </Link>
          <a href="#features" className={navClass}>
            Features
          </a>
          <a href="#how-it-works" className={navClass}>
            How It Works
          </a>
          <Link
            to="/create"
            className="inline-flex h-9 items-center rounded-lg bg-[#E9EBDB] px-4 text-sm font-semibold text-[#1E2115] transition-colors hover:bg-[#D8DCC4] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none"
          >
            Wrap a wish
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-10 place-items-center rounded-lg text-[#E9EBDB] transition-colors hover:bg-[#272B1C] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none md:hidden"
        >
          {open ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-[#E9EBDB]/10 px-3 pt-2 pb-4 sm:px-4 md:hidden"
        >
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-[15px] font-semibold text-[#E9EBDB] transition-colors hover:bg-[#272B1C] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-[#E9EBDB]/15 bg-[#272B1C] text-[#E9EBDB]">
              <HomeIcon className="size-4" aria-hidden="true" />
            </span>
            Home
            <ChevronRight
              className="ml-auto size-4 text-[#A6AA94]"
              aria-hidden="true"
            />
          </Link>
          <Link
            to="/wall"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-[15px] font-semibold text-[#E9EBDB] transition-colors hover:bg-[#272B1C] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-[#E9EBDB]/15 bg-[#272B1C] text-[#E9EBDB]">
              <Compass className="size-4" aria-hidden="true" />
            </span>
            Browse
            <ChevronRight
              className="ml-auto size-4 text-[#A6AA94]"
              aria-hidden="true"
            />
          </Link>
          <a
            href="#features"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-[15px] font-semibold text-[#E9EBDB] transition-colors hover:bg-[#272B1C] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-[#E9EBDB]/15 bg-[#272B1C] text-[#E9EBDB]">
              <Sparkles className="size-4" aria-hidden="true" />
            </span>
            Features
            <ChevronRight
              className="ml-auto size-4 text-[#A6AA94]"
              aria-hidden="true"
            />
          </a>
          <a
            href="#how-it-works"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-[15px] font-semibold text-[#E9EBDB] transition-colors hover:bg-[#272B1C] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-[#E9EBDB]/15 bg-[#272B1C] text-[#E9EBDB]">
              <ListOrdered className="size-4" aria-hidden="true" />
            </span>
            How It Works
            <ChevronRight
              className="ml-auto size-4 text-[#A6AA94]"
              aria-hidden="true"
            />
          </a>
          <Link
            to="/create"
            onClick={() => setOpen(false)}
            className="mt-3 flex h-11 items-center justify-center rounded-lg bg-[#E9EBDB] px-4 text-[15px] font-semibold text-[#1E2115] transition-colors hover:bg-[#D8DCC4] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none"
          >
            Wrap a wish
          </Link>
        </nav>
      )}
    </header>
  );
}
