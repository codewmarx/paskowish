import { ArrowRight, Gift, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { brutalShadow, brutalBorder, pressEffect } from "@/lib/brutalStyles";
import decorateImg from "@/assets/illustrations/decorate.svg";
import catHumanImg from "@/assets/illustrations/cat-human.svg";
import santaImg from "@/assets/illustrations/santa-claus.svg";
import Countdown from "@/components/home/Countdown";

// (Hero right side: layered unDraw illustrations, no card panel.)

export default function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-7xl items-center gap-10 overflow-x-clip px-4 pt-12 pb-16 sm:px-6 lg:grid-cols-2 lg:pt-20">
      <div>
        <Badge
          className={`rounded-full bg-[#FFC300] px-3 py-1 text-xs font-black tracking-widest text-[#141414] uppercase ${brutalBorder} ${brutalShadow}`}
        >
          <Sparkles className="size-3.5" />
          Paskong Wish Board
        </Badge>
        <h1 className="font-display mt-6 text-5xl leading-[0.95] font-extrabold tracking-[-0.04em] sm:text-6xl lg:text-7xl">
          Send a
          <br />
          Christmas
          <br />
          Wish<span className="text-[#E63946]">.</span>
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed font-medium text-[#141414]/80">
          Pin a secret wish under a codename, or sign it with your name. No
          login needed, just create, share the link, and spread the cheer.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button
            size="lg"
            nativeButton={false}
            className={`h-12 rounded-full bg-[#E63946] px-6 text-base font-bold text-white hover:bg-[#E63946] ${brutalBorder} ${brutalShadow} ${pressEffect}`}
            render={<Link to="/create" />}
          >
            <Gift className="size-5" />
            Create a Wish
            <ArrowRight className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            nativeButton={false}
            className={`h-12 rounded-full bg-[#FFFBF0] px-6 text-base font-bold text-[#141414] hover:bg-[#FFFBF0] ${brutalBorder} ${brutalShadow} ${pressEffect}`}
            render={<Link to="/wall" />}
          >
            See the Wall
          </Button>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-md flex-col items-center gap-4">
        <div className="relative aspect-448/420 w-full" aria-hidden="true">
          <img
            src={decorateImg}
            alt=""
            className="absolute top-[-3%] left-[37%] w-[94%] -translate-x-1/2 -rotate-1"
          />
          <img
            src={santaImg}
            alt=""
            className="absolute right-[-4%] bottom-[15%] z-20 w-[44%] rotate-4"
          />
          <img
            src={catHumanImg}
            alt=""
            className="absolute right-[12%] bottom-[-6%] z-10 w-[56%] rotate-2"
          />
        </div>
        <Countdown />
      </div>
    </section>
  );
}
