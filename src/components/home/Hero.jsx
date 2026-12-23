import { Gift } from "lucide-react";
import { Link } from "react-router-dom";
import decorateImg from "@/assets/illustrations/decorate.svg";
import catHumanImg from "@/assets/illustrations/cat-human.svg";
import santaImg from "@/assets/illustrations/santa-claus.svg";
import Countdown from "@/components/home/Countdown";

// Hero right side: layered unDraw illustrations, toned down for dark olive.
export default function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-7xl items-center gap-10 overflow-x-clip px-4 pt-12 pb-16 sm:px-6 lg:grid-cols-2 lg:pt-20">
      <div className="mx-auto max-w-xl text-center lg:mx-0 lg:pl-12 lg:text-left">
        <h1 className="font-display text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] text-[#E9EBDB] sm:text-5xl lg:text-[76px]">
          Send a
          <br />
          Christmas
          <br />
          Wish<span className="text-[#B9C27E]">.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-[16rem] text-[15px] leading-relaxed font-medium text-balance text-[#A6AA94] sm:max-w-md sm:text-base lg:mx-0">
          A heartfelt wish for someone you love, anytime, no login needed.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
          <Link
            to="/create"
            className="inline-flex h-11 items-center gap-1.5 rounded-lg bg-[#E9EBDB] px-4 text-sm font-semibold text-[#1E2115] transition-colors hover:bg-[#D8DCC4] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none"
          >
            <Gift className="size-4" aria-hidden="true" />
            Create a Wish
          </Link>
          <Link
            to="/wall"
            className="inline-flex h-11 items-center rounded-lg bg-[#272B1C] px-5 text-[15px] font-semibold text-[#E9EBDB] transition-colors hover:bg-[#2F341F] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none"
          >
            See the Wall
          </Link>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-sm flex-col items-center gap-4 opacity-90 saturate-[.85] lg:max-w-md">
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
