import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t-2 border-[#141414]  bg-[#141414] text-[#FFF6E5]">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm font-bold sm:px-6">
        <p>PaskoWish - Merry Christmas</p>
        <p className="flex items-center gap-2 text-[#FFF6E5]/70">
          <Heart className="size-4 text-[#E63946]" />
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}
