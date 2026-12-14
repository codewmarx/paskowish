# PaskoWish — Design

## Mood

Neo-brutalism meets Christmas: flat colors, thick black borders, hard offset shadows, playful stickers.
Bold and friendly — never corporate, glossy, or glassy.

## Color tokens

| Token            | Hex       | Use                     |
| ---------------- | --------- | ----------------------- |
| Cream background | `#FFF6E5` | Page background, Hero/HowItWorks/CTA frame |
| Paper white      | `#FFFBF0` | Cards, panels, header — warm off-white     |
| Mint Mist        | `#E8F5EF` | Fresh on the Wall band        |
| Blush Mist       | `#FFF0F3` | Audience band                 |
| Ink              | `#141414` | Borders, text, shadows        |
| Christmas red    | `#E63946` | Primary accents, CTAs   |
| Pine green       | `#1D7874` | Secondary accents       |
| Gold             | `#FFC300` | Highlights, badges      |
| Candy pink       | `#FF8FA3` | Soft accents, theme use |
| Sky              | `#7FDBFF` | Sparing accent only     |

Keep contrast high: ink on cream/gold/pink for text; white on ink/red/green (white/70 for secondary text on ink).

## Shape and shadow rules

- Borders: `2px` solid ink on cards, buttons, inputs, badges.
- Shadows: hard offset, no blur — `shadow-[4px_4px_0_#141414]` (small elements: `2px 2px 0`; How It Works showcase cards: `6px`).
- Radius: small only (`rounded-lg` / 8px max) on UI surfaces. Pills allowed for sticker-like badges and main CTA buttons (Header, Hero, CTA panel). Exceptions: How It Works showcase cards use `rounded-2xl` (16px); Audience bento tiles use `rounded-[20px]`; CTA panel uses `rounded-[28px]`.
- Slight rotations (`-1deg`–`2deg`) on stickers/badges for playfulness; content stays straight. Exception: How It Works showcase cards tilt as a whole (`-2deg` to `+1.5deg`).

## Typography

- Fonts: Sora (display/headings/numbers/logo) + Inter (body/UI/user-generated text). Display: Sora 700–800, `tracking-[-0.04em]`, `leading-[0.95]`; body/UI: Inter regular/medium.
- Headings: Sora extrabold, tight leading, uppercase kickers sparingly.
- One extra font family (Sora) allowed in v1; no others.
- UI copy: English only in v1. Known exception: existing Tagalog marquee text (revisit later; do not change incidentally).

## Wish card themes (stored as keys, mapped here)

| Key       | Card bg             | Accent  |
| --------- | ------------------- | ------- |
| `classic` | Cream `#FFF6E5`     | Red     |
| `candy`   | Pink `#FFD6DE`      | Red     |
| `pine`    | Mint `#CDE7D8`      | Green   |
| `gold`    | Gold tint `#FFE9A8` | Ink/Red |

Themes change card colors only — never layout or text color safety.

## Components

- Page container: `mx-auto w-full max-w-7xl px-4 sm:px-6` on every section — do not vary width per section (exception: Still Pasko story uses `max-w-6xl` as a deliberate editorial inset). Section surfaces: cream base (Hero, How It Works, CTA frame), Blush Mist (Still Pasko, Audience), Mint Mist reserved for the future `/wall` page, ink anchors (FAQ full-bleed, CTA panel, Footer); separate sections with surface color, not top borders.
- Header: Paper bar with ink PW mark and anchor nav to existing sections (How It Works, Audience, FAQ); no CTA button — Hero owns the primary action.
- shadcn/ui: Button, Card, Input, Textarea, Label, Badge — all restyled with tokens above.
- `WishCard`: sealed state shows To name, hint, and a gift/seal affordance; open state reveals message + wishlist.
- `Countdown`: days/hrs/min/sec to Dec 25, 00:00 local time.
- `Snowfall`: lightweight CSS/JS snow overlay, `pointer-events-none`, low opacity.
- Marquee strip on home: "Merry Christmas • Share a wish • PaskoWish •" repeated.
- `StillPaskoSection`: centered manifesto + 4 illustrated vignette cards (table, small gift, across distances, better days) using unDraw illustrations (see README credits); static story beat between Hero and How It Works, no photos/testimonials.
- `AudienceSection` ("Say It Out Loud. Or Keep It Secret."): use-case cards by recipient type with Secret/Open/Either badges; static in v1, no fake testimonials/stats.
- `FaqSection`: full-bleed ink section (background spans viewport width; content stays in the 7xl container) with shadcn Accordion rows — white text and chevrons, gold focus ring, heading at `text-4xl` (below showcase headings), 6 FAQs max.
- Footer: ink background, brand blurb, anchor links to existing sections only, Create CTA, copyright bar; no legal/social links until real pages/accounts exist.

## Interaction details

- Gift reveal is a real `<button>` (keyboard accessible), with a short scale/rotate animation.
- Copy-link uses `navigator.clipboard` with a visible "Copied" confirmation.
- Native share via `navigator.share` when available; fall back to copy button.
- Buttons must have visible focus rings (ink outline offset) — never remove outlines.

## Motion and accessibility

- Respect `prefers-reduced-motion`: disable snowfall and reveal animations.
- Minimum 44px tap targets; form labels always visible (no placeholder-only labels).
- Mobile-first layout; wall grid collapses to one column.

## Do / Don't

- Do: flat colors, hard shadows, sticker badges, generous spacing, big readable type.
- Don't: gradients as decoration, blur/glassmorphism, soft drop shadows, purple-blue SaaS palettes, stock-photo hero images, autoplay media.
