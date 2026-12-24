import { Check, Lock, Mail, Plus } from "lucide-react";
import { brutalBorder } from "@/lib/brutalStyles";

const steps = [
  {
    number: "01",
    title: "Write a wish",
    text: "Add a message and an optional wishlist for someone you love.",
    cardClass: "bg-[#FFFBF0] text-[#141414]",
    numberClass: "text-[#3A3F2C]",
    positionClass: "-rotate-2 md:translate-y-6",
    mini: "wish",
  },
  {
    number: "02",
    title: "Seal it or sign it",
    text: "Stay secret behind a codename, or sign your name loud and proud.",
    cardClass: "bg-[#FFC300] text-[#141414]",
    numberClass: "text-[#141414]",
    positionClass: "rotate-[1.5deg] md:-translate-y-2",
    mini: "secret",
  },
  {
    number: "03",
    title: "Share the link",
    text: "Send it on Messenger or IG or let them find it on the wall.",
    cardClass: "bg-[#141414] text-[#FFF6E5]",
    numberClass: "text-[#FFC300]",
    positionClass: "-rotate-1 md:translate-y-6",
    mini: "share",
  },
];

function DottedArrow({ className }) {
  return (
    <svg
      viewBox="0 0 80 32"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute -top-9 hidden w-20 text-[#E9EBDB]/40 lg:block ${className}`}
    >
      <path
        d="M4 24 C24 6 48 4 68 13"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="0.1 8"
      />
      <path
        d="M58 4 L71 12 L59 20"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MiniWish() {
  return (
    <div
      aria-hidden="true"
      className="flex items-center gap-3 rounded-xl border border-[#E9EBDB]/15 bg-[#1E2115] p-3"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#FFC300] text-[#141414]">
        <Mail className="size-4" />
      </span>
      <span className="flex-1 space-y-2">
        <span className="block h-2.5 w-24 rounded-full bg-[#E9EBDB]/70" />
        <span className="block h-2.5 w-14 rounded-full bg-[#E9EBDB]/35" />
      </span>
      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#B9C27E] text-[#141414]">
        <Check className="size-3.5" />
      </span>
    </div>
  );
}

function MiniSecret() {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-between rounded-full bg-[#141414] px-4 py-2.5 text-[#FFF6E5]"
    >
      <span className="flex items-center gap-2 text-sm font-bold">
        <Lock className="size-4" />
        Secret mode
      </span>
      <span className="grid size-6 place-items-center rounded-full bg-[#FFC300] text-[#141414]">
        <Plus className="size-3.5" />
      </span>
    </div>
  );
}

function MiniShare() {
  return (
    <div
      aria-hidden="true"
      className="rounded-xl border-2 border-white/25 bg-white/10 p-3"
    >
      <svg viewBox="0 0 200 56" fill="none" className="h-12 w-full">
        <path
          d="M6 44 C40 44 56 24 88 27 S150 38 192 10"
          stroke="#FFC300"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="0.1 8"
        />
        <circle cx="6" cy="44" r="5" fill="#FFC300" />
        <circle cx="192" cy="10" r="5" fill="#FFC300" />
      </svg>
    </div>
  );
}

function MiniVisual({ kind }) {
  if (kind === "wish") return <MiniWish />;
  if (kind === "secret") return <MiniSecret />;
  return <MiniShare />;
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="overflow-x-clip">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] text-[#E9EBDB] sm:text-5xl">
          How it works
          <br />
          in three steps<span className="text-[#B9C27E]">.</span>
        </h2>

        <div className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-6 lg:gap-8">
          <DottedArrow className="left-[29%]" />
          <DottedArrow className="left-[62%]" />

          {steps.map((step, i) => (
            <article
              key={step.title}
              className={`rounded-2xl p-6 transition-transform duration-300 hover:rotate-0 sm:p-7 ${step.cardClass} ${step.positionClass} ${brutalBorder} shadow-[6px_6px_0_#141414]`}
            >
              <span
                aria-hidden="true"
                className={`font-display block text-7xl leading-none font-extrabold tracking-tighter ${step.numberClass}`}
              >
                {step.number}
              </span>
              <h3 className="font-display mt-4 text-2xl font-extrabold tracking-[-0.02em]">
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed font-medium opacity-75">
                {step.text}
              </p>
              <div className="mt-6">
                <MiniVisual kind={step.mini} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
