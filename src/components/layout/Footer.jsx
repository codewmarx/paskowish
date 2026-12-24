import { Snowflake } from "lucide-react";
import { Link } from "react-router-dom";

const headingClass =
  "text-[11px] font-bold tracking-[0.22em] text-[#A6AA94] uppercase";
const linkClass =
  "text-sm font-medium text-[#E9EBDB]/80 transition-colors hover:text-[#E9EBDB]";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-[#141414] text-[#E9EBDB]">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex w-fit items-center gap-2.5">
              <span className="grid size-9 -rotate-3 place-items-center rounded-lg bg-[#272B1C] text-[#FFC300]">
                <Snowflake className="size-5" aria-hidden="true" />
              </span>
              <span className="font-display text-base font-bold tracking-tight text-[#FFC300]">
                paskowish
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed font-medium text-[#A6AA94]">
              Pin a Christmas wish, seal it with a codename or sign it out
              loud, and share the link.
            </p>
          </div>

          <nav aria-label="Explore">
            <h2 className={headingClass}>Explore</h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link to="/" className={linkClass}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/create" className={linkClass}>
                  Create a wish
                </Link>
              </li>
              <li>
                <Link to="/wall" className={linkClass}>
                  Wall
                </Link>
              </li>
              <li>
                <Link to="/#features" className={linkClass}>
                  Features
                </Link>
              </li>
              <li>
                <Link to="/#how-it-works" className={linkClass}>
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/#audience" className={linkClass}>
                  Who It&apos;s For
                </Link>
              </li>
              <li>
                <Link to="/#faq" className={linkClass}>
                  FAQ
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Legal">
            <h2 className={headingClass}>Legal</h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link to="/terms" className={linkClass}>
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/privacy" className={linkClass}>
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className={headingClass}>Contact us</h2>
            <p className="mt-4">
              <a
                href="mailto:garado602@gmail.com"
                className={linkClass}
              >
                garado602@gmail.com
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#E9EBDB]/10 pt-6 text-sm font-medium text-[#A6AA94]">
          <p>
            © {CURRENT_YEAR} PaskoWish. All rights reserved.
          </p>
          <p>Merry Christmas.</p>
        </div>
      </div>
    </footer>
  );
}
