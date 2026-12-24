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
import { Link, useLocation } from "react-router-dom";

const desktopLinkClass =
  "relative inline-flex items-center text-sm font-semibold transition-colors hover:text-white focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:ring-offset-4 focus-visible:ring-offset-[#1E2115] focus-visible:outline-none";

const mobileLinkClass =
  "flex items-center gap-3 rounded-lg px-2 py-2.5 text-[15px] font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none";

function DesktopNavLink({ to, label, active, onClick, section = false }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      aria-current={active ? (section ? "location" : "page") : undefined}
      className={`${desktopLinkClass} ${
        active ? "text-white" : "text-[#E9EBDB]/75"
      }`}
    >
      {label}
    </Link>
  );
}

function MobileNavLink({ to, label, icon: Icon, active, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      aria-current={
        active ? (to.startsWith("/#") ? "location" : "page") : undefined
      }
      className={`${mobileLinkClass} ${
        active
          ? "bg-[#272B1C] text-white"
          : "text-[#E9EBDB] hover:bg-[#272B1C]"
      }`}
    >
      <span
        className={`grid size-9 shrink-0 place-items-center rounded-full border ${
          active
            ? "border-[#E9EBDB]/30 bg-[#3A3F2C] text-white"
            : "border-[#E9EBDB]/15 bg-[#272B1C] text-[#E9EBDB]"
        }`}
      >
        <Icon className="size-4" aria-hidden="true" />
      </span>
      {label}
      <ChevronRight
        className={`ml-auto size-4 ${
          active ? "text-white" : "text-[#A6AA94]"
        }`}
        aria-hidden="true"
      />
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  const onHome = pathname === "/";
  const homeActive = onHome && !hash;
  const browseActive = pathname === "/wall";
  const featuresActive = onHome && hash === "#features";
  const howItWorksActive = onHome && hash === "#how-it-works";

  function closeMenu() {
    setOpen(false);
  }

  function handleSectionClick(event, sectionHash) {
    closeMenu();
    if (onHome && hash === sectionHash) {
      event.preventDefault();
      document
        .getElementById(sectionHash.slice(1))
        ?.scrollIntoView({ block: "start" });
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#E9EBDB]/10 bg-[#1E2115] text-[#E9EBDB]">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-2.5 focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:ring-offset-4 focus-visible:ring-offset-[#1E2115] focus-visible:outline-none"
        >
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
          <DesktopNavLink
            to="/"
            label="Home"
            active={homeActive}
            onClick={closeMenu}
          />
          <DesktopNavLink
            to="/wall"
            label="Browse"
            active={browseActive}
            onClick={closeMenu}
          />
          <DesktopNavLink
            to="/#features"
            label="Features"
            active={featuresActive}
            onClick={(event) => handleSectionClick(event, "#features")}
            section
          />
          <DesktopNavLink
            to="/#how-it-works"
            label="How It Works"
            active={howItWorksActive}
            onClick={(event) => handleSectionClick(event, "#how-it-works")}
            section
          />
          <Link
            to="/create"
            onClick={closeMenu}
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
          <MobileNavLink
            to="/"
            label="Home"
            icon={HomeIcon}
            active={homeActive}
            onClick={closeMenu}
          />
          <MobileNavLink
            to="/wall"
            label="Browse"
            icon={Compass}
            active={browseActive}
            onClick={closeMenu}
          />
          <MobileNavLink
            to="/#features"
            label="Features"
            icon={Sparkles}
            active={featuresActive}
            onClick={(event) => handleSectionClick(event, "#features")}
          />
          <MobileNavLink
            to="/#how-it-works"
            label="How It Works"
            icon={ListOrdered}
            active={howItWorksActive}
            onClick={(event) => handleSectionClick(event, "#how-it-works")}
          />
          <Link
            to="/create"
            onClick={closeMenu}
            className="mt-3 flex h-11 items-center justify-center rounded-lg bg-[#E9EBDB] px-4 text-[15px] font-semibold text-[#1E2115] transition-colors hover:bg-[#D8DCC4] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none"
          >
            Wrap a wish
          </Link>
        </nav>
      )}
    </header>
  );
}
