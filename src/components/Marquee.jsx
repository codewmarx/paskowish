import { Star } from "lucide-react";

export default function Marquee() {
  const items = Array.from({ length: 8 }, (_, i) => (
    <span key={i} className="flex items-center gap-4 px-4">
      Pasko Na! <Star className="size-3.5" /> Mag Wish Ka!{" "}
      <Star className="size-3.5" /> PaskoWish <Star className="size-3.5" />
    </span>
  ));

  return (
    <div className="overflow-hidden border-b-2 border-[#141414] bg-[#141414] text-[#FFF6E5]">
      <div className="marquee-track font-display flex w-max py-2 text-xs font-extrabold tracking-[0.2em] uppercase">
        <div className="flex">{items}</div>
        <div className="flex" aria-hidden="true">
          {items}
        </div>
      </div>
    </div>
  );
}
