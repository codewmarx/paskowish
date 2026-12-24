import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import songImg from "@/assets/mockups/song-mockup-1.png";
import previewImg from "@/assets/mockups/preview-mockup.png";
import themeImg from "@/assets/mockups/theme-mockup.png";

const features = [
  {
    step: "01",
    label: "Song",
    title: "Say it with a song",
    text: "Search Apple Music or YouTube, or paste a track link. It rides along on the card.",
    details: ["Preview before you attach", "Apple Music, YouTube, or a link"],
    image: songImg,
    width: 2420,
    height: 3813,
    shapeClass: "bg-[#FFC300] [transform:translateX(-50%)_rotate(-3deg)]",
  },
  {
    step: "02",
    label: "Live preview",
    title: "See it as you write",
    text: "Your message, song, and theme update the card live. No surprises when they open it.",
    details: ["Updates as you type", "Exactly what they will see"],
    image: previewImg,
    width: 1311,
    height: 2708,
    shapeClass: "bg-[#CDE7D8] [transform:translateX(-50%)_rotate(2deg)]",
  },
  {
    step: "03",
    label: "Card themes",
    title: "Pick a look that fits",
    text: "Twelve themes, from Candy to Pine. Pick the one that feels like them.",
    details: ["12 card looks", "From Candy to Pine"],
    image: themeImg,
    width: 2419,
    height: 3811,
    shapeClass: "bg-[#FF8FA3] [transform:translateX(-50%)_rotate(-2deg)]",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="overflow-x-clip">
      <div className="mx-auto w-full max-w-7xl px-4 pt-12 pb-10 sm:px-6 sm:pt-14 sm:pb-12">
        <div className="grid items-end gap-6 lg:grid-cols-2">
          <div className="text-right lg:col-start-2">
            <p className="text-xs font-black tracking-[0.2em] text-[#A6AA94] uppercase">
              Features
            </p>
            <h2 className="font-display mt-3 text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] text-[#E9EBDB] sm:text-5xl">
              Made to feel
              <br />
              like a gift<span className="text-[#B9C27E]">.</span>
            </h2>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-[28px] border border-[#E9EBDB]/15 bg-[#272B1C] sm:mt-12">
          <div className="grid md:grid-cols-3">
            {features.map((feature, index) => (
              <article
                key={feature.label}
                className={`group flex min-w-0 flex-col ${
                  index > 0
                    ? "border-t border-[#E9EBDB]/10 md:border-t-0 md:border-l"
                    : ""
                }`}
              >
                <div className="relative flex h-72 items-center justify-center px-6 py-6 sm:h-80 sm:px-8 sm:py-8 lg:h-[380px] lg:px-10 lg:py-10 xl:h-[420px]">
                  <div
                    aria-hidden="true"
                    className={`absolute top-[14%] bottom-[14%] left-1/2 w-[54%] max-w-[230px] rounded-[24px] ${feature.shapeClass}`}
                  />
                  <img
                    src={feature.image}
                    alt=""
                    width={feature.width}
                    height={feature.height}
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                    aria-hidden="true"
                    className="relative h-full w-auto max-w-full object-contain select-none"
                  />
                </div>

                <div className="flex flex-1 flex-col border-t border-[#E9EBDB]/10 bg-[#141414] px-6 py-6 transition-colors duration-300 group-hover:bg-[#1A1916] sm:px-8 sm:py-8 lg:px-10 lg:py-10">
                  <div className="flex flex-1 flex-col">
                    <p className="text-xs font-black tracking-[0.2em] text-[#A6AA94] uppercase">
                      <span className="text-[#B9C27E]">{feature.step}</span>
                      {" · "}
                      {feature.label}
                    </p>
                    <h3 className="font-display mt-2 text-2xl leading-[1.02] font-extrabold tracking-[-0.03em] text-[#E9EBDB]">
                      {feature.title}
                      <span className="text-[#B9C27E]">.</span>
                    </h3>
                    <p className="mt-2 max-w-sm text-[15px] leading-relaxed font-medium text-pretty text-[#A6AA94]">
                      {feature.text}
                    </p>

                    <ul className="mt-auto space-y-2 pt-5">
                      {feature.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-center gap-2 text-sm font-semibold text-[#D8DCC4]"
                        >
                          <span
                            aria-hidden="true"
                            className="grid size-5 shrink-0 place-items-center rounded-full border border-[#E9EBDB]/15 bg-[#1E2115] text-[#B9C27E]"
                          >
                            <Check className="size-3" strokeWidth={3} />
                          </span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="flex justify-end border-t border-[#E9EBDB]/10 bg-[#141414] px-6 py-5 sm:px-8 lg:px-10">
            <Link
              to="/create"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E9EBDB] transition-colors hover:text-[#FFC300] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none"
            >
              Try it on a wish
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
