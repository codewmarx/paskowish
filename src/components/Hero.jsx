import { ArrowRight, Gift, Mail, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import CountdownSticker from "@/components/Countdown.jsx";
import {
  INK,
  brutalShadow,
  brutalBorder,
  pressEffect,
} from "@/lib/brutalStyles.js";

function HeroCard({ bg, to, label, className }) {
  return (
    <div
      className={`absolute w-56 rounded-lg p-4 sm:w-64 ${bg} ${brutalBorder} ${brutalShadow} ${className}`}
    >
      <div className="flex items-center justify-between">
        <span
          className={`grid size-9 place-items-center rounded-md bg-[#E63946] text-white ${brutalBorder}`}
        >
          <Mail className="size-4" />
        </span>
        <Badge className="border-2 border-[#141414]  bg-white font-bold text-[#141414]">
          {label}
        </Badge>
      </div>
      <p className="mt-4 text-2xl font-black">For: {to}</p>
      <p className="mt-1 text-xs font-semibold text-[#141414]/70">
        Tap to open
      </p>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 pt-12 pb-16 sm:px-6 lg:grid-cols-2 lg:pt-20">
      <div>
        <Badge
          className={`rounded-full bg-[#FFC300] px-3 py-1 text-xs font-black tracking-widest text-[#141414] uppercase ${brutalBorder} ${brutalShadow}`}
        >
          <Sparkles className="size-3.5" />
          Paskong Wish Board
        </Badge>
        <h1 className="font-display mt-6 text-5xl leading-[0.95] font-extrabold tracking-[-0.04em] sm:text-6xl lg:text-7xl">
          Send a Christmas{" "}
          <span
            className={`inline-block -rotate-2 rounded-lg bg-[#FFC300] px-3 ${brutalBorder} ${brutalShadow}`}
          >
            Wish.
          </span>
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed font-medium text-[#141414]/80">
          Pin a secret wish under a codename, or sign it with your name. No
          login needed — just create, share the link, and spread the cheer.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button
            size="lg"
            className={`h-12 rounded-lg px-6 text-base font-bold text-white ${brutalBorder} ${brutalShadow} ${pressEffect}`}
          >
            <Gift className="size-5" />
            Create a Wish
            <ArrowRight className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className={`h-12 rounded-lg bg-white px-6 text-base font-bold text-[#141414] ${brutalBorder} ${brutalShadow} ${pressEffect}`}
            render={<a href="#wall" />}
          >
            See the Wall
          </Button>
        </div>
        <p className="mt-5 flex items-center gap-2 text-sm font-bold text-[#141414]/70">
          Free to pin · Your name stays hidden on Secret Wishes
        </p>
      </div>

      <div className="relative mx-auto h-95 w-full max-w-md sm:h-105">
        <div
          className={`dot-grid absolute inset-4 rotate-2 rounded-lg bg-[#FFE9A8] ${brutalBorder}`}
          aria-hidden="true"
        />
        <HeroCard
          bg="bg-[#FFD6DE]"
          to="Marko"
          label="Open Wish"
          className="top-16 left-0 rotate-6"
        />
        <HeroCard
          bg="bg-[#CDE7D8]"
          to="My Siblings"
          label="Secret"
          className="top-24 right-0 -rotate-6"
        />
        <div className="absolute top-1/2 left-1/2 w-60 -translate-x-1/2 -translate-y-1/2 -rotate-2 sm:w-72">
          <div
            className={`rounded-lg bg-[#FFF6E5] p-5 ${brutalBorder} ${brutalShadow} shadow-[6px_6px_0_${INK}]`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`grid size-11 place-items-center rounded-lg bg-[#E63946] text-white ${brutalBorder} ${brutalShadow}`}
              >
                <Gift className="size-5" />
              </span>
              <Badge className="border-2 border-[#141414] bg-[#FFC300] font-bold text-[#141414]">
                Sealed
              </Badge>
            </div>
            <p className="mt-4 text-3xl font-black">For: You</p>
            <p className="mt-1 text-sm font-semibold text-[#141414]/70 italic">
              "The one that got away"
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#141414] px-3 py-1.5 text-xs font-bold tracking-widest text-[#FFF6E5] uppercase">
              <Sparkles className="size-3.5" />
              Tap to open
            </p>
          </div>
        </div>
        <CountdownSticker />
        <div
          className={`absolute bottom-2 left-2 rotate-2 rounded-full bg-white px-4 py-2 text-sm font-black ${brutalBorder} ${brutalShadow}`}
        >
          Silent Christmas #3000
        </div>
      </div>
    </section>
  );
}
