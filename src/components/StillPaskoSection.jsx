// Illustrations: unDraw (undraw.co) — free to use; see README "Credits".
import { brutalBorder, brutalShadow } from "@/lib/brutalStyles";
import tableImg from "@/assets/illustrations/table.svg";
import giftImg from "@/assets/illustrations/gifts.svg";
import linkImg from "@/assets/illustrations/link.svg";
import betterDaysImg from "@/assets/illustrations/better-days.svg";

const scenes = [
  {
    image: tableImg,
    backdropClass: "bg-[#FFD6DE]",
    title: "A simple handa, shared.",
    text: "Noche Buena was never about the feast being grand. It's about everyone finally around the table even if the handa is simple.",
  },
  {
    image: giftImg,
    backdropClass: "bg-[#FFE9A8]",
    title: "A wish costs nothing and means everything.",
    text: "When money is tight, “good health,” “rest,” and “more time together” are gifts too.",
  },
  {
    image: linkImg,
    backdropClass: "bg-[#CDE7D8]",
    title: "Some love travels by link.",
    text: "Work, distance, and adult life scatter us. A message can still arrive right on time.",
  },
  {
    image: betterDaysImg,
    backdropClass: "bg-[#DFF3FF]",
    title: "We wish for better days.",
    text: "Good health, steady work, more time together. Pasko wishes are hopes we send ahead.",
  },
];

export default function StillPaskoSection() {
  return (
    <section id="story" className="bg-[#FFF0F3]">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] text-[#141414] sm:text-5xl">
            Life got harder. Pasko still brings us together.
          </h2>
          <p className="mx-auto mt-4 max-w-md leading-relaxed font-medium text-[#141414]/70">
            Prices rise, schedules pile up, and families live farther apart.
            Still, December finds a way to put us in one room or one thread.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 sm:gap-6">
          {scenes.map((scene) => (
            <article
              key={scene.title}
              className={`flex flex-col items-center rounded-[20px] bg-white p-6 text-center ${brutalBorder} ${brutalShadow} sm:p-8 `}
            >
              <div className="relative flex h-44 w-full items-center justify-center sm:h-48">
                <span
                  aria-hidden="true"
                  className={`absolute h-40 w-44 rounded-t-full rounded-b-[2rem] ${scene.backdropClass}`}
                />
                <img
                  src={scene.image}
                  alt=""
                  className="relative h-full w-auto object-contain"
                />
              </div>
              <h3 className="font-display mt-6 text-xl leading-tight font-extrabold tracking-[-0.02em] sm:text-2xl">
                {scene.title}
              </h3>
              <p className="mt-2 max-w-md text-[15px] leading-relaxed font-medium text-[#141414]/70">
                {scene.text}
              </p>
            </article>
          ))}
        </div>

        <p className="font-display mt-10 text-center text-xl font-extrabold tracking-[-0.02em] sm:text-2xl">
          A wish is a small way to say: I remember you.
        </p>
      </div>
    </section>
  );
}
