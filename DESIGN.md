# PaskoWish — Design

## Mood

Neo-brutalism meets Christmas: flat colors, thick black borders, hard offset shadows, playful stickers.
Bold and friendly — never corporate, glossy, or glassy.

## Color tokens

| Token            | Hex       | Use                     |
| ---------------- | --------- | ----------------------- |
| Cream background | `#FFF6E5` | Page background, Hero/HowItWorks/CTA frame |
| Paper white      | `#FFFBF0` | Cards, panels, header — warm off-white     |
| Olive Night      | `#1E2115` | `/create` and `/wall` page background |
| Olive Surface    | `#272B1C` | Fields, segmented track, flat panels  |
| Olive Selected   | `#3A3F2C` | Selected rows and active theme option |
| Olive Text       | `#E9EBDB` | Primary text on olive                 |
| Olive Muted      | `#A6AA94` | Secondary text, placeholders on olive |
| Olive Lime       | `#B9C27E` | Accent on olive, title period         |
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
- UI copy: English only in v1.
- Writing: plain words, no em dashes, in docs and UI copy.

## Wish card themes (stored as keys, mapped here)

| Key       | Card bg             | Accent  |
| --------- | ------------------- | ------- |
| `classic` | Cream `#FFF6E5`     | Red     |
| `candy`   | Pink `#FFD6DE`      | Red     |
| `pine`    | Mint `#CDE7D8`      | Green   |
| `gold`    | Gold tint `#FFE9A8` | Ink/Red |

Themes change card colors only — never layout or text color safety.

## Components

- Page container: `mx-auto w-full max-w-7xl px-4 sm:px-6` on every home section — do not vary width per section (exception: Still Pasko story uses `max-w-6xl` as a deliberate editorial inset). Section surfaces: cream base (Hero, How It Works, CTA frame), Blush Mist (Still Pasko, Audience), Olive Night (wall, create), ink anchors (FAQ full-bleed, CTA panel, Footer); separate sections with surface color, not top borders.
- Page container, forms: one narrow centered column, `mx-auto w-full max-w-xl px-4 sm:px-6`. Create sits directly on the olive canvas. Nothing sits beside the form.
- Header: Paper bar with ink PW mark and anchor nav to existing sections (How It Works, Audience, FAQ); no CTA button. Hero owns the primary action.
- Subpages: no header bar and no footer. A ghost Home button sits at the top of the column, then a real page `h1`.
- Create page: full dark olive form with no card. Fields sit on Olive Night with an Olive Surface fill and no resting border, soft ivory focus ring only. Mode is a segmented pill track with a near-black selected pill. To and From share one row from `sm` up, stacked on mobile; in Secret mode the codename panel takes the second half with a Shuffle regenerate button. Hint is full width. Every text field shows its limit inside on the right, 11px muted numerals. Wishlist is a full-width section with its label and Add item or remove action on one row; one optional item's name, link, and price sit directly below, with link and price side by side from `sm` up. Price takes digits only. Card theme is inline on one row: label plus a compact trigger with a three-dot swatch and the current name. Clicking opens a centered searchable dialog listing themes with swatches; picking one applies it and closes. No share toggle. Groups separated by spacing only, no rules. Errors `#FF9AA5`. Title in Sora 24px with an Olive Lime period. Type scale: 11px meta, 12px helpers, 13px labels, 14px typed text and submit. Submit stays red, the single loud element, with a small line-art gift mark. Every rectangle uses one 8px radius. Fields are 40px tall, submit 44px.
- Wall: Olive Night surface, Paper wish cards, paper buttons only. No red on the wall.
- shadcn/ui: Button, Input, Textarea, Label, Badge, Field, RadioGroup, Toast, InputGroup, Spinner, Separator, Accordion, Dialog — default styling first, tokens above only where a brand color is needed.
- `Countdown`: days/hrs/min/sec to Dec 25, 00:00 local time.
- `Snowfall`: lightweight CSS/JS snow overlay, `pointer-events-none`, low opacity.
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
