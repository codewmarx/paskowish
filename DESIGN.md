# PaskoWish — Design

## Mood

Neo-brutalism meets Christmas: flat colors, thick black borders, hard offset shadows, playful stickers.
Bold and friendly — never corporate, glossy, or glassy.

## Color tokens

| Token            | Hex       | Use                     |
| ---------------- | --------- | ----------------------- |
| Cream background | `#FFF6E5` | Page background         |
| Ink              | `#141414` | Borders, text, shadows  |
| Christmas red    | `#E63946` | Primary accents, CTAs   |
| Pine green       | `#1D7874` | Secondary accents       |
| Gold             | `#FFC300` | Highlights, badges      |
| Candy pink       | `#FF8FA3` | Soft accents, theme use |
| Sky              | `#7FDBFF` | Sparing accent only     |

Keep contrast high: ink on cream/gold/pink for text; white only on red/green.

## Shape and shadow rules

- Borders: `2px` solid ink on cards, buttons, inputs, badges.
- Shadows: hard offset, no blur — `shadow-[4px_4px_0_#141414]` (small elements: `2px 2px 0`; How It Works showcase cards: `6px`).
- Radius: small only (`rounded-lg` / 8px max) on UI surfaces. Pills allowed for sticker-like badges. Exception: How It Works showcase cards use `rounded-2xl` (16px).
- Slight rotations (`-1deg`–`2deg`) on stickers/badges for playfulness; content stays straight. Exception: How It Works showcase cards tilt as a whole (`-2deg` to `+1.5deg`).

## Typography

- Font: Inter (from the Vega preset) for v1. Display headings: weight 800–900, `tracking-[-0.04em]`, `leading-[0.95]`; body/UI: Inter regular/medium.
- Headings: bold/black, tight leading, uppercase kickers sparingly.
- No extra font downloads in v1.

## Wish card themes (stored as keys, mapped here)

| Key       | Card bg             | Accent  |
| --------- | ------------------- | ------- |
| `classic` | Cream `#FFF6E5`     | Red     |
| `candy`   | Pink `#FFD6DE`      | Red     |
| `pine`    | Mint `#CDE7D8`      | Green   |
| `gold`    | Gold tint `#FFE9A8` | Ink/Red |

Themes change card colors only — never layout or text color safety.

## Components

- shadcn/ui: Button, Card, Input, Textarea, Label, Badge — all restyled with tokens above.
- `WishCard`: sealed state shows To name, hint, and a gift/seal affordance; open state reveals message + wishlist.
- `Countdown`: days/hrs/min/sec to Dec 25, 00:00 local time.
- `Snowfall`: lightweight CSS/JS snow overlay, `pointer-events-none`, low opacity.
- Marquee strip on home: "Merry Christmas • Share a wish • PaskoWish •" repeated.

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
