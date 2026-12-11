import { Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { brutalBorder, brutalShadow } from "@/lib/brutalStyles.js";

//mock up data, will replace with real values from db later
const previewWishes = [
  {
    to: "Maria",
    from: "Silent Reindeer #241",
    mode: "Secret",
    hint: "The one from our class section",
    bg: "bg-[#FFF6E5]",
    accent: "bg-[#E63946] text-white",
  },
  {
    to: "Kuya Ben",
    from: "Ate Lira",
    mode: "Open",
    hint: "For your new work bag",
    bg: "bg-[#FFD6DE]",
    accent: "bg-[#FFC300]",
  },
  {
    to: "Teacher Ana",
    from: "Candy Cane Fox #88",
    mode: "Secret",
    hint: "Thank you for everything",
    bg: "bg-[#CDE7D8]",
    accent: "bg-[#1D7874] text-white",
  },
  {
    to: "Marko",
    from: "Bestie Jules",
    mode: "Open",
    hint: "Our annual exchange gift",
    bg: "bg-[#FFE9A8]",
    accent: "bg-[#E63946] text-white",
  },
];

export default function LatestWishes() {
  return (
    <section id="wall" className="border-t-2 border-[#141414] bg-white/40">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            Fresh on the Wall
          </h2>
          <Badge className="border-2 border-[#141414] bg-[#1D7874] font-bold text-white">
            Mockup Preview
          </Badge>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {previewWishes.map((wish) => (
            <article
              key={wish.to}
              className={`rounded-lg p-5 transition-transform hover:-translate-y-1 hover:rotate-1 ${wish.bg} ${brutalBorder} ${brutalShadow}`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`grid size-9 place-items-center rounded-md ${wish.accent} ${brutalBorder} ${brutalShadow}`}
                >
                  <Mail className="size-4" />
                </span>
                <Badge
                  variant="outline"
                  className="border-2 border-[#141414] bg-white font-bold"
                >
                  {wish.mode}
                </Badge>
              </div>
              <p className="mt-4 text-xl font-black">For: {wish.to}</p>
              <p className="text-sm font-bold text-[#141414]/70">
                From: {wish.from}
              </p>
              <p className="mt-3 text-sm font-medium text-[#141414]/70 italic">
                "{wish.hint}"
              </p>
              <p className="mt-4 text-xs font-black tracking-widest uppercase">
                Tap to open
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
