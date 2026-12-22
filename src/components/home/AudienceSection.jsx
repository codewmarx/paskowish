import { Gift, Heart, Home, Sparkles, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { brutalBorder } from "@/lib/brutalStyles";

const ways = [
  {
    icon: Heart,
    iconClass: "bg-[#FFD6DE] text-[#141414]",
    title: "Your crush",
    sub: "A message only they will understand",
    badge: "Secret",
    badgeClass: "border-[#141414] bg-[#FFC300] text-[#141414]",
  },
  {
    icon: Users,
    iconClass: "bg-[#FFC300] text-[#141414]",
    title: "Best friend",
    sub: "Signed by you, wishlist attached",
    badge: "Open",
    badgeClass: "border-[#141414] bg-[#FFF6E5] text-[#141414]",
  },
  {
    icon: Home,
    iconClass: "bg-[#CDE7D8] text-[#141414]",
    title: "Family & teachers",
    sub: "Gratitude, finally said out loud",
    badge: "Open",
    badgeClass: "border-[#141414] bg-[#FFF6E5] text-[#141414]",
  },
  {
    icon: Gift,
    iconClass: "bg-[#E63946] text-white",
    title: "Secret Santa exchange",
    sub: "Let the wishlist do the talking",
    badge: "Either",
    badgeClass: "border-[#FFF6E5]/60 bg-transparent text-[#FFF6E5]",
  },
  {
    icon: Sparkles,
    iconClass: "bg-[#7FDBFF] text-[#141414]",
    title: "Yourself",
    sub: "Your own Christmas list, pinned",
    badge: "Either",
    badgeClass: "border-[#FFF6E5]/60 bg-transparent text-[#FFF6E5]",
  },
];

const highlights = [
  {
    pill: "Secret",
    dotClass: "bg-[#FFC300]",
    word: "Shhh.",
    sub: "Codename + a message only they get.",
    tileClass: "bg-[#FFD6DE] text-[#141414]",
  },
  {
    pill: "Open",
    dotClass: "bg-[#1D7874]",
    word: "Bestie.",
    sub: "Signed by you, wishlist attached.",
    tileClass: "bg-[#FFC300] text-[#141414]",
  },
  {
    pill: "Open",
    dotClass: "bg-[#1D7874]",
    word: "Thank you.",
    sub: "Say the gratitude out loud.",
    tileClass: "bg-[#CDE7D8] text-[#141414]",
  },
  {
    pill: "Either",
    dotClass: "bg-[#7FDBFF]",
    word: "My list.",
    sub: "Your own wishlist, pinned.",
    tileClass: "bg-[#FFFBF0] text-[#141414]",
  },
];

const tileShadow = "shadow-[5px_5px_0_#141414]";

export default function AudienceSection() {
  return (
    <section id="audience" className="bg-[#FFF0F3]">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6">
        <div className="rounded-[20px] p-0 sm:p-8 lg:p-10">
          <div className="grid items-end gap-6 lg:grid-cols-2">
            <div className="text-right lg:col-start-2">
              <p className="text-xs font-black tracking-[0.2em] text-[#141414]/60 uppercase">
                Who it&apos;s for
              </p>
              <h2 className="font-display mt-3 text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] sm:text-5xl">
                Say It Out Loud.
                <br />
                Or Keep It Secret.
              </h2>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            <article
              className={`flex min-w-0 flex-col rounded-[20px] bg-[#141414] p-6 text-[#FFF6E5] sm:col-span-2 sm:p-8 lg:row-span-2 ${brutalBorder} shadow-[6px_6px_0_#141414]`}
            >
              <p className="text-xs font-black tracking-[0.2em] text-[#FFF6E5]/60 uppercase">
                Ways to wish
              </p>
              <h3 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
                Five ways to say it.
              </h3>

              <ul className="mt-6 flex-1 divide-y divide-white/15">
                {ways.map((way) => (
                  <li
                    key={way.title}
                    className="flex items-center gap-3 py-3.5"
                  >
                    <span
                      aria-hidden="true"
                      className={`grid size-10 shrink-0 place-items-center rounded-full border-2 border-[#141414] ${way.iconClass}`}
                    >
                      <way.icon className="size-4.5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] leading-tight font-bold">
                        {way.title}
                      </span>
                      <span className="mt-0.5 line-clamp-2 text-sm text-[#FFF6E5]/60">
                        {way.sub}
                      </span>
                    </span>
                    <Badge
                      className={`ml-auto shrink-0 border-2 px-2.5 font-bold ${way.badgeClass}`}
                    >
                      {way.badge}
                    </Badge>
                  </li>
                ))}
              </ul>
            </article>

            {highlights.map((tile) => (
              <article
                key={tile.word}
                className={`flex min-h-48 min-w-0 flex-col rounded-[20px] p-6 ${tile.tileClass} ${brutalBorder} ${tileShadow}`}
              >
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#141414] px-3 py-1 text-[11px] font-black tracking-[0.18em] text-[#FFF6E5] uppercase">
                  <span className={`size-1.5 rounded-full ${tile.dotClass}`} />
                  {tile.pill}
                </span>
                <div className="mt-auto pt-10">
                  <p className="font-display text-4xl leading-none font-extrabold tracking-[-0.04em]">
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
