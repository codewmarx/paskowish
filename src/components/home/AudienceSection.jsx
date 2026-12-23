import { Gift, Heart, Home, Sparkles, Users } from "lucide-react";
import HandshakeIcon from "@/components/icons/HandshakeIcon";
import PinIcon from "@/components/icons/PinIcon";
import PenIcon from "@/components/icons/PenIcon";
import UserSecretIcon from "@/components/icons/UserSecretIcon";

const ways = [
  {
    icon: Heart,
    title: "Your crush",
    sub: "A message only they will understand",
    mode: "Secret",
  },
  {
    icon: Users,
    title: "Best friend",
    sub: "Signed by you, wishlist attached",
    mode: "Open",
  },
  {
    icon: Home,
    title: "Family & teachers",
    sub: "Gratitude, finally said out loud",
    mode: "Open",
  },
  {
    icon: Gift,
    title: "Secret Santa exchange",
    sub: "Let the wishlist do the talking",
    mode: "Either",
  },
  {
    icon: Sparkles,
    title: "Yourself",
    sub: "Your own Christmas list, pinned",
    mode: "Either",
  },
];

const highlights = [
  {
    icon: UserSecretIcon,
    word: "Sent under a codename.",
    sub: "Your name stays private.",
    tileClass: "bg-[#FFD6DE] text-[#141414]",
  },
  {
    icon: PenIcon,
    word: "Signed with your name.",
    sub: "Signed, with your wishlist.",
    tileClass: "bg-[#FFC300] text-[#141414]",
  },
  {
    icon: HandshakeIcon,
    word: "Gratitude, out loud.",
    sub: "For teachers and family.",
    tileClass: "bg-[#CDE7D8] text-[#141414]",
  },
  {
    icon: PinIcon,
    word: "Your list, on the wall.",
    sub: "Your wishlist, pinned.",
    tileClass: "bg-[#FFFBF0] text-[#141414]",
  },
];

export default function AudienceSection() {
  return (
    <section id="audience">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6">
        <div className="rounded-[20px] p-0 sm:p-8 lg:p-10">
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

          <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            <article
              className="flex min-w-0 flex-col rounded-[20px] border-2 border-[#E9EBDB]/10 bg-[#141414] p-6 text-[#E9EBDB] sm:col-span-2 sm:p-8 lg:row-span-2"
            >
              <h3 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#FFC300] sm:text-3xl lg:text-4xl">
                Five ways to say it<span className="text-[#B9C27E]">.</span>
              </h3>

              <ul className="mt-6 flex-1 divide-y divide-[#E9EBDB]/10">
                {ways.map((way) => (
                  <li
                    key={way.title}
                    className="flex items-center gap-3 py-3 sm:py-3.5"
                  >
                    <span
                      aria-hidden="true"
                      className="grid size-9 shrink-0 place-items-center rounded-full border border-[#E9EBDB]/15 bg-[#272B1C] text-[#E9EBDB] sm:size-10"
                    >
                      <way.icon className="size-4.5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm leading-tight font-bold sm:text-[15px]">
                        {way.title}
                      </span>
                      <span className="mt-0.5 line-clamp-2 text-[13px] text-[#A6AA94] sm:text-sm">
                        {way.sub}
                      </span>
                    </span>
                    <span className="hidden shrink-0 text-[11px] font-bold tracking-[0.18em] text-[#A6AA94] uppercase sm:block">
                      {way.mode}
                    </span>
                  </li>
                ))}
              </ul>
            </article>

            {highlights.map((tile) => (
              <article
                key={tile.word}
                className={`flex min-h-48 min-w-0 flex-col rounded-[20px] border-2 border-[#E9EBDB]/10 p-6 ${tile.tileClass}`}
              >
                <span
                  aria-hidden="true"
                  className="self-end text-[#141414]"
                >
                  <tile.icon className="size-10" />
                </span>
                <div className="mt-auto pt-10">
                  <p className="font-display text-[22px] leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-2xl lg:text-[28px]">
                    {tile.word}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#141414]/70">
                    {tile.sub}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
