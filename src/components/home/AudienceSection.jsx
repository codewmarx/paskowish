import { useState } from "react";
import {
  Gift,
  Heart,
  House,
  Lock,
  Mail,
  PenLine,
  Pin,
  Users,
} from "lucide-react";

const MODES = {
  open: { label: "Open", icon: PenLine },
  secret: { label: "Secret", icon: Lock },
};
const MODE_ORDER = ["open", "secret"];

const ways = [
  {
    icon: Heart,
    mode: "secret",
    title: "Your crush",
    sub: "A message only they will understand, no name attached.",
  },
  {
    icon: Gift,
    mode: "secret",
    title: "Secret Santa exchange",
    sub: "Let the wishlist do the talking for you.",
  },
  {
    icon: Mail,
    mode: "secret",
    title: "Someone you miss",
    sub: "For the person far away, sealed with a codename.",
  },
  {
    icon: Users,
    mode: "open",
    title: "Best friend",
    sub: "Signed by you, with your wishlist attached.",
  },
  {
    icon: House,
    mode: "open",
    title: "Family & everyone",
    sub: "Gratitude, finally said out loud. For anyone close to you.",
  },
  {
    icon: Pin,
    mode: "open",
    title: "Your list, pinned",
    sub: "Your own Christmas list, signed and on the wall.",
  },
];

export default function AudienceSection() {
  const [activeMode, setActiveMode] = useState(null);

  return (
    <section id="audience">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid items-end gap-6 lg:grid-cols-2">
          <div className="text-right lg:col-start-2">
            <p className="text-xs font-black tracking-[0.2em] text-[#A6AA94] uppercase">
              Who it&apos;s for
            </p>
            <h2 className="font-display mt-3 text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] text-[#E9EBDB] sm:text-5xl">
              Say It Out Loud<span className="text-[#B9C27E]">.</span>
              <br />
              or Keep It Secret<span className="text-[#B9C27E]">.</span>
            </h2>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-[28px] border border-[#E9EBDB]/25 bg-[#2F341F] sm:mt-12">
          <div className="flex flex-col items-center gap-5 p-6 text-center sm:p-8 md:flex-row md:items-center md:justify-between md:text-left lg:p-10 lg:py-8">
            <div className="min-w-0 max-w-lg">
              <h3 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#FFC300] sm:text-3xl">
                Six ways to say it<span className="text-[#B9C27E]">.</span>
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed font-medium text-pretty text-[#D8DCC4]">
                One wish each, for the people who matter.
              </p>
            </div>

            <div className="flex flex-col items-center gap-2 lg:items-end">
              <div
                role="group"
                aria-label="Highlight a wish mode"
                className="flex shrink-0 rounded-full border border-[#141414] bg-[#141414] p-1"
              >
                {MODE_ORDER.map((key) => {
                  const option = MODES[key];
                  const selected = activeMode === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveMode(selected ? null : key)}
                      className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-bold transition-colors focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none md:h-9 md:px-4 md:text-sm ${
                        selected
                          ? "bg-[#E9EBDB] text-[#141414]"
                          : "text-[#D8DCC4] hover:bg-[#272B1C]"
                      }`}
                    >
                      <option.icon
                        className="size-3.5 md:size-4"
                        aria-hidden="true"
                      />
                      {option.label}
                    </button>
                  );
                })}
              </div>
              {activeMode !== null && (
                <p className="text-xs font-semibold text-[#A6AA94] md:hidden">
                  Tap again to clear
                </p>
              )}
            </div>
          </div>

          <ul className="grid auto-rows-fr border-t border-[#E9EBDB]/10 bg-[#141414] sm:grid-cols-2 lg:grid-cols-3">
            {ways.map((way, index) => {
              const dimmed = activeMode !== null && way.mode !== activeMode;
              return (
                <li
                  key={`${way.mode}-${way.title}`}
                  className={`min-w-0 border-[#E9EBDB]/10 p-6 transition-all duration-300 sm:p-7 ${
                    index > 0 ? "border-t" : ""
                  } ${
                    index % 2 === 1 ? "sm:border-l" : ""
                  } sm:[&:nth-child(n+3)]:border-t lg:[&:nth-child(-n+3)]:border-t-0 lg:border-l lg:first:border-l-0 lg:[&:nth-child(n+4)]:border-t ${
                    dimmed
                      ? "opacity-55 saturate-50"
                      : "opacity-100 hover:bg-[#1A1916]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className="grid size-11 shrink-0 place-items-center rounded-full border border-[#E9EBDB]/15 bg-[#272B1C] text-[#B9C27E]"
                    >
                      <way.icon className="size-5" />
                    </span>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-black tracking-[0.16em] uppercase ${
                        way.mode === "secret"
                          ? "bg-[#B9C27E] text-[#141414]"
                          : "border border-[#E9EBDB]/25 text-[#E9EBDB]"
                      }`}
                    >
                      {MODES[way.mode].label}
                    </span>
                  </div>

                  <p className="font-display mt-4 text-xl leading-[1.08] font-extrabold tracking-[-0.02em] text-[#E9EBDB]">
                    {way.title}
                  </p>
                  <p className="mt-1.5 max-w-[28ch] text-sm leading-relaxed text-pretty text-[#A6AA94]">
                    {way.sub}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
