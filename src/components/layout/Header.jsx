import { Link } from "react-router-dom";
import { brutalBorder, brutalShadow } from "@/lib/brutalStyles";

export default function Header() {
  return (
    <header className="border-b-2 border-[#141414] bg-[#FFFBF0]">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-3">
          <span
            className={`grid size-10 -rotate-3 place-items-center rounded-lg bg-[#141414] text-sm font-black text-[#FFF6E5] ${brutalBorder} ${brutalShadow}`}
          >
            PW
          </span>
          <span className="font-display text-xl font-extrabold tracking-tight">
            PaskoWish
          </span>
        </Link>
        <nav className="flex items-center gap-4 sm:gap-6">
          <a
            href="#how-it-works"
            className="hidden text-sm font-bold underline-offset-4 hover:underline sm:block"
          >
            How It Works
          </a>
          <a
            href="#audience"
            className="hidden text-sm font-bold underline-offset-4 hover:underline sm:block"
          >
            Who It&apos;s For
          </a>
          <a
            href="#faq"
            className="hidden text-sm font-bold underline-offset-4 hover:underline sm:block"
          >
            FAQ
          </a>
        </nav>
      </div>
    </header>
  );
}
