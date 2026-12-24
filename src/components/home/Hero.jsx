import { Gift } from "lucide-react";
import { Link } from "react-router-dom";
import decorateImg from "@/assets/illustrations/decorate-animated.svg";
import catHumanImg from "@/assets/illustrations/cat-human-animated.svg";
import santaImg from "@/assets/illustrations/santa-claus-animated.svg";
import Countdown from "@/components/home/Countdown";

// Hero right side: layered animated illustrations over a painted cream backdrop.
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

      <div className="mx-auto flex w-full max-w-sm flex-col items-center gap-4 lg:max-w-md">
        <div className="relative w-full">
          <svg
            className="absolute inset-0 h-full w-full [overflow:visible]"
            viewBox="0 0 600 560"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <filter
                id="hero-paint-edge"
                x="-15%"
                y="-15%"
                width="130%"
                height="130%"
              >
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.015 0.09"
                  numOctaves="2"
                  seed="7"
                  result="noise"
                />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="30" />
              </filter>
            </defs>
            <g filter="url(#hero-paint-edge)" fill="#EFE3C8">
              <path d="M-30 82C130 36 290 26 420 32C485 35 538 44 568 58L546 82L572 96L548 122C370 152 180 150 2 138L14 114L-20 104Z" />
              <path d="M18 182C210 132 410 140 594 168L578 192L600 206L576 230C400 258 210 248 42 238L54 210L24 200Z" />
              <path d="M-10 272C190 222 380 230 560 258L544 280L566 294L542 318C370 344 180 336 14 326L26 298L-4 290Z" />
              <path d="M34 362C220 312 420 320 596 348L580 370L602 384L578 408C410 434 230 426 58 416L70 388L38 380Z" />
              <path d="M2 456C200 408 400 416 566 442L550 464L572 478L548 502C400 540 220 545 36 536L30 502L4 488Z" />
              <path d="M-25 128C60 105 150 118 205 138C215 165 190 190 120 200C60 208 0 198 -25 185Z" />
              <path d="M150 62C230 38 320 52 360 78C370 108 330 132 250 138C180 143 130 120 122 96C118 78 132 66 150 62Z" />
            </g>
          </svg>
          <div className="relative z-10 p-5 sm:p-6">
            <div className="relative aspect-448/420 w-full" aria-hidden="true">
              <img
                src={decorateImg}
                alt=""
                className="absolute top-[-3%] left-[33.5%] w-[97%] -translate-x-1/2 -rotate-1"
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
          </div>
        </div>
        <Countdown />
      </div>
    </section>
  );
}
