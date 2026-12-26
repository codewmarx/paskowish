---
name: PaskoWish
description: Anonymous Christmas wish sharing with Secret and Open modes and a public wall.
colors:
  cream-bg: "#FFF6E5"
  paper-white: "#FFFBF0"
  olive-night: "#1E2115"
  olive-surface: "#272B1C"
  olive-selected: "#3A3F2C"
  olive-text: "#E9EBDB"
  olive-muted: "#A6AA94"
  olive-lime: "#B9C27E"
  blush-mist: "#FFF0F3"
  ink: "#141414"
  christmas-red: "#E63946"
  pine-green: "#1D7874"
  gold: "#FFC300"
  candy-pink: "#FF8FA3"
  sky: "#7FDBFF"
  error-on-olive: "#FF9AA5"
typography:
  display:
    fontFamily: "Sora, sans-serif"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Sora, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Geist, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
  label:
    fontFamily: "Geist, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
  meta:
    fontFamily: "Geist, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 400
---

# Design System: PaskoWish

## Overview

**Creative North Star: "Pasko Sticker Sheet"** — Neo-brutalism meets Christmas: flat colors, thick black borders, hard offset shadows, playful stickers; bold and friendly, never corporate, glossy, or glassy. A cut-paper sticker sheet on a dark board: dark olive story, make, and browse rooms, one clear primary action per screen. Key traits: flat fills, 2px ink borders, hard offset shadows, 10px radius, Sora + Geist, ivory primary actions on dark surfaces.

## Colors

Dark olive runs through home, create, and wall; ink anchors the FAQ and footer; paper and cream remain on wish cards. Component tokens: `.impeccable/design.json`.

### Primary

- **Christmas red** (`#E63946`): primary accents and CTAs; the only loud element on `/create` (AA-safe `#D22B38` there, see Buttons). **Ink** (`#141414`): borders, text, hard shadows on light surfaces.

### Secondary

- **Olive Night** (`#1E2115`): `/create`, `/wall`, and home page base (header through Who It's For, plus the CTA wrapper). **Olive Surface** (`#272B1C`): fields, segmented track, flat panels, dialogs. **Olive Selected** (`#3A3F2C`): selected rows and active options. **Olive Text** (`#E9EBDB`): primary text on olive. **Olive Muted** (`#A6AA94`): secondary text, placeholders. **Olive Lime** (`#B9C27E`): accent on olive, title period.
- **Gold** (`#FFC300`): highlights, badges, FAQ focus ring. **Pine green** (`#1D7874`): secondary accents. **Candy pink** (`#FF8FA3`): soft accents, theme use. **Sky** (`#7FDBFF`): sparing accent only.

### Neutral

- **Cream background** (`#FFF6E5`): light card details such as the Open-mode badge. **Paper white** (`#FFFBF0`): wish cards and panels. **Error on olive** (`#FF9AA5`): form errors on dark surfaces.
  **The Contrast Rule.** Ink on cream, gold, or pink text; white on ink, red, or green (white/70 for secondary text on ink). **The Theme Safety Rule.** Twelve wish card themes live in `src/lib/themes.js` (keys `classic`, `candy`, `pine`, `gold`, `frost`, `slate`, `ube`, `cocoa`, `parol`, `cranberry`, `blue`, `cornflower`); every background stays light for ink text, and themes change colors only, never layout or contrast safety. The theme accent owns the card's hard offset shadow; the card border is 1px ink, and ink stays text and internal controls.

## Typography

**Display font:** Sora (headings, numbers, logo), 700–800, `tracking-[-0.04em]`, `leading-[0.95]`. **Body font:** Geist (body, UI, user text), regular/medium. Sora and Courier Prime (card message and From/To values only) are the extra families in v1; headings extrabold, tight leading, uppercase kickers sparingly.

- **Title**: Sora 24px extrabold on subpages, Olive Lime period. **Body**: Geist 14px typed text and submit label. **Label**: Geist 13px semibold in softened Olive Text `#D8DCC4`. **Meta**: Geist 11px muted counters/helpers; helpers 12px. **Card message**: Courier Prime 15px regular, leading 1.6, the hero tier on wish cards, stepping down to 14px/1.55 past 180 characters and 14px/1.5 past 340 so long messages stay bounded; past 400 characters the message area caps at 200px and scrolls internally at every width (scrollbar hidden, latest text kept in view) so card height stays fixed; message limit is 1,000 characters. From/To values are Courier Prime bold, labels stay Geist muted, rows/meta stay 11–13px dense card metadata. **Copy rules**: English only in v1, plain words, no em dashes, in UI and docs.

## Layout

- Home sections: shared `mx-auto w-full max-w-7xl px-4 sm:px-6`, width never varies per section. Separate surfaces by color, never top borders: Olive Night base, ink FAQ and footer anchors.
- Forms and subpages: one centered `max-w-xl` column (`px-4 sm:px-6`); create sits directly on olive. From `lg`, create widens to `max-w-5xl`: form on the left, sticky **Card Preview** on the right, with the Card theme control above the card. Below `lg` the same preview sits between the title and the form and scrolls away with the page, and Home shares the title's row. Home and Wall share `HomeLayout` with persistent Header and Footer (no Home button on Wall); create and legal pages render bare with their own Home button and real `h1`. Mobile-first; wall grid one column on mobile, two at `md`, three at `xl`.

## Elevation & Depth

Flat by default; depth is structural (hard offset shadows, no blur; tonal olive layering). Shadow vocabulary: `4px 4px 0 #141414` raised cards/panels, `2px 2px 0` badges/stickers/compact buttons, `6px 6px 0` How It Works showcase cards. **The No Blur Rule:** no gradients, blur/glass, or soft shadows; sole exception is the Dialog popup (`shadow-2xl` over `bg-black/50 backdrop-blur-sm`).

## Shapes

- `2px` solid ink borders on cards, buttons, inputs, badges. Radius uniform 10px on UI rectangles (shadcn `--radius` token); pills for sticker badges and the Audience toggle. Exceptions: How It Works cards 16px; Countdown 24px; CTA, Features showcase, and Audience panels 28px.
- Slight rotations (`-1deg` to `2deg`) on stickers/badges; Hero illustrations tilt up to `4deg`, Features phone backdrops rotate `-3deg` to `2deg`, and How It Works cards tilt as a whole (`-2deg` to `+1.5deg`). Content stays straight.

## Components

- **Header**: sticky Olive Night bar with subtle bottom border, gold snowflake tile mark on Olive Surface with lowercase bold Sora wordmark in gold, nav (Home, Browse, Features, How It Works) with white active/hover emphasis and no gold underline, and an ivory Wrap a wish button on `md` up; below `md` a hamburger button opens a panel with icon-chip rows for the same links (Olive Surface + white active chip) and a full-width Wrap a wish button. Features and How It Works link to home section anchors from any page; Create and legal pages stay bare.
- **Buttons**: Submit is ivory (`#E9EBDB` fill, ink `#1E2115` 14px semibold label, hover `#D8DCC4` — same treatment as the Done/Got-it buttons), 44px, 10px radius, send icon. Row actions (Add item, Add song, Card theme trigger): 32px visual, 12px, `#272B1C` fill (hover `#2F341F`), 20px leading glyph/thumbnail, right-aligned on the label row, 44px hit areas. Focus rings: 1px ivory/40 on inputs; never ink on olive.
- **Inputs**: Olive Surface fill on Olive Night, no resting border, 40px tall; limit counter inside right (11px muted, screen-reader equivalent text); errors `#FF9AA5`.
- **Create page**: full dark olive form, no card, spacing-only groups. Mode segmented pill (near-black selected) with per-mode helper line. From/To one row from `sm` (stacked on mobile), matching the card order; Secret swaps From for the codename panel with Shuffle regenerate. Message required (field auto-grows to a 320px cap, 480px on desktop, then scrolls with hidden scrollbar; no manual resize), with a tiny right-aligned muted Reset icon+text row below it only while any field, wishlist item, or song has content (clicking opens an Olive Surface confirmation dialog with safe default Keep writing and AA-safe red Reset wish action, so drafts are never cleared by accident); Then **Optional extras** section: Song and Wishlist rows. Song dialog: full-width search input (magnifier icon at idle, clear X while typing; Enter submits the search or a pasted link, spinner while loading) for Apple Music (iTunes) search, YouTube search only when Apple fails or returns no results, or paste a YouTube, Spotify, or Apple Music track link, up to fifteen results with Apple Music rows first (six visible, scroll), arrow keys, and a muted notice when Apple Music is unavailable; idle shows the helper line plus one horizontal scroll strip of two compact rows (six chips each) of 32px avatar artist chips with subtle olive fill and border, shuffled per open/clear from a 37-artist local-thumbnail pool (no fetch), hidden once typing/searching; YouTube rows have a Preview control that expands the row in place with the official embed and iTunes rows play their 30-second clip in a pinned gold panel above the results (custom play/pause, decorative bars, no seek or segment choice; results scroll beneath) with the official Listen on Apple Music SVG badge linked to the track and "Preview provided courtesy of iTunes" attribution (badge kept unmodified at 30px high, one at a time, click a row or its Preview control to preview and click again to stop; Done attaches the previewed song, X cancels); YouTube embeds still expand in their row; a dedicated footer with a single smaller Done button appears only when results are showing; the picked song shows on a fixed-width trigger (thumbnail + truncated title) that never shifts the trash icon beside it. Card theme dialog: searchable swatch list, pick applies and closes. A **Card Preview** mirrors theme, recipient, message, sender or codename, gift item, and song live; its Card theme control sits above the card, the Card Preview label sits small and subtle at the bottom-right, and the card face itself is not interactive; the preview's share square is decorative and opens a small popover noting sharing opens after submit. Submit stays on the create page and opens a centered Olive Surface "Wish created" dialog over it (gift+check emblem, uppercase kicker, Sora title, confirmation line, compact summary card with theme swatch + recipient + sender/codename + mode badge; footer Cancel resets the form, primary ivory Go to wall navigates to `/wall`); on mobile the submit button sticks to a bottom bar with safe-area padding, static from `sm` up.
- **Dialog**: Olive Surface popup, `max-w-md`, 14px radius (`rounded-xl`), blurred black/50 backdrop; header title + close above a search input and separate Search button; options 40px rows, active in Olive Selected. Song dialog is wider at `max-w-lg` with six visible result rows.
- **Wish card and wall**: card face opens with an aligned muted `From:`/`To:` label column (bold truncated values), a bordered mode badge top-right (Open white, Secret ink with ivory text), then the message as the largest text, and gift/song rows flowing under it; song strip uses 16:9 YouTube art or square 40px Spotify/iTunes cover. The preview card shows the date centered with a decorative share square and a small popover noting sharing opens after submit; the wall share icon copies the link to the clipboard with a check mark and toast confirmation (selection fallback when the Clipboard API is unavailable). Wall: Olive Night, compact Paper cards, paper buttons only (plus a compact ivory `New wish` button with an ink plus icon and sage hard shadow at the right of the `Recent wishes` toolbar below search so create stays visible without the mobile menu), no red; centered Sora headline, narrower Paper White search bar with ink border, 10px radius, muted sage hard offset shadow and subtle focus lift, "Recent wishes" toolbar, responsive 1/2/3 column grid with matching compact skeleton, empty/error states. Compact wall cards are fixed height on desktop and mobile (From/To, mode badge, a 3-line clamped message, when present a passive song strip with thumbnail, title, artist, and the date + time from `created_at` centered at the bottom below the song strip; no share button and no playback). Clicking a card opens a centered floating modal (capped near 34rem on mobile, and on desktop from `lg` stays 34rem for short messages while long messages widen to 48rem, no X close button; backdrop/Escape closes, max viewport height with internal scroll for long messages) in the theme paper style with border, accent hard shadow, no date divider lines, full message, gift item, expanded song area, and a footer with the date/time centered below the song and one tiny icon-only share button at the right that copies the generated `/w/:slug` link: iTunes autoplay audio laid out like a music player (square art left, title/artist, progress bar and times, circular play/pause right; no Apple badge/attribution in the wall modal); YouTube official embed autoplay; Spotify display-only. Opening animates with a short Christmas-card pop and settling sway, a one-shot gold halo ring, and a restrained Christmas burst of snowflakes, filled stars, sparkles, and colored dots radiating from the card edges; one-shot only and fully disabled under reduced motion. Card Preview stays date-only. Opening `/w/:slug` shows the same wall with that wish's modal open automatically; closing it returns to the wall. Message text uses justified spacing with consistent left/right edges on desktop and mobile.
- **Home sections**: Hero on Olive Night (no badge, smaller headline/paragraph, centered on mobile, ivory + Olive Surface actions, animated illustrations over a painted cream backdrop); `Countdown` to Dec 25 00:00 local on Olive Surface; `FeaturesSection` after Hero: right-aligned header like the audience section, one framed showcase panel (`rounded-[28px]`, 15% ivory border on Olive Surface) built as table cells: padding lives inside each cell, borders run edge-to-edge from the panel top to the CTA rule (vertical on `md` up, horizontal on mobile); transparent phone mockups sit in a fixed-height stage (`h-72 sm:h-80 lg:h-[380px] xl:h-[420px]`, symmetric padding so phones clear the hairline below) over identical-size rotated flat color backdrops (gold, Pine mint `#CDE7D8`, candy pink) so captions align at every width, separated from the text block by a full-width hairline; the text deck below that rule is ink `#141414` (continuous across columns, dividers run through it, CTA row shares the ink) and lightens one barely-there neutral step to `#1A1916` on column hover (`group-hover`, warm gray a hair above ink, no shadow or motion); each cell carries a lime-number kicker, a heading, one support sentence, and two short proof details, closed by a full-width CTA row with a quiet `Try it on a wish` link to `/create`; How It Works step cards keep their original fills (paper 01 with dark-olive number, gold 02, ink 03; heading dot in Olive Lime); `AudienceSection` is one framed panel (25% ivory border on a lighter olive fill one step above Olive Surface, so the edge reads against Olive Night): a gold "Six ways to say it." heading with a two-line supporting paragraph, and a smaller black create-page segmented toggle (~40px mobile / ~44px desktop, centered on mobile, with a "Tap again to clear" hint when active) that dims the cells of the other mode to 55% opacity without hiding any; all six distinct recipient cells are always visible in an ink `#141414` deck below (Secret: crush, Secret Santa exchange, someone you miss; Open: best friend, family & everyone, your list pinned), hairline-divided, each carrying a small mode badge, icon tile, title, and a balanced two-line sub, with the same subtle `#1A1916` hover lift as Features, no color fills, no fake stats; `Snowfall` overlay (`pointer-events-none`, low opacity) where used.
- **FaqSection**: full-bleed ink contrast break, Accordion rows (ivory text/chevrons, gold focus ring), `text-4xl` heading, 6 FAQs max. **CTA**: Olive Night wrapper, ink panel, ivory/olive actions. **Footer**: ink, brand + tagline, Explore/Legal/Contact columns, copyright row. **Legal pages** (`/privacy`, `/terms`): dark olive `SubpageShell` with Home button, plain-language sections, contact email.

- **shadcn/ui**: Button, Input, Textarea, Label, Field, RadioGroup, Toast, Spinner, Separator, Accordion, Dialog, Popover. Default styling first; brand tokens only where needed.

## Do's and Don'ts

### Do

- Use flat colors, hard shadows, sticker badges, generous spacing, big readable type.
- Accessibility commitments (touch targets, focus visibility, labels, reduced motion): `PRODUCT.md` § Accessibility & Inclusion.

### Don't

- Don't use gradients, blur/glass, soft shadows, purple-blue palettes, stock-photo heroes, or autoplay media on page load; wall songs play only when a card or shared modal opens (with a tap-to-play fallback if the browser blocks sound on a fresh `/w/:slug` load); don't change wish card layout or text colors per theme.
