import { Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { brutalBorder, brutalShadow, pressEffect } from "@/lib/brutalStyles";

export default function Header() {
  return (
    <header className={`border-b-2 border-[#141414] bg-[#FFFBF0]`}>
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="/" className="flex items-center gap-3">
          <span
            className={`grid size-10 -rotate-3 place-items-center rounded-lg bg-[#E63946] text-sm font-black text-white ${brutalBorder} ${brutalShadow}`}
          >
            PW
          </span>
          <span className="font-display text-xl font-extrabold tracking-tight">
            PaskoWish
          </span>
        </a>
        <nav className="flex items-center gap-2 sm:gap-4">
          <a
            href="#wall"
            className="hidden text-sm font-bold underline-offset-4 hover:underline sm:block"
          >
            See the Wall
          </a>
          <Button
            className={`h-11 rounded-lg px-4 text-sm font-bold text-white ${brutalBorder} ${brutalShadow} ${pressEffect}`}
          >
            <Gift className="size-4" />
            Create a Wish
          </Button>
        </nav>
      </div>
    </header>
  );
}
