# PaskoWish

Create and share a Christmas message and optional wishlist by link, and browse all wishes on a public wall. No login needed.

**Status:** Homepage and create flow (with song picker) are built. Wish pages, wall data/search, and the Supabase data layer are next in the build order (see `ARCHITECTURE.md`).

## How it works

- **Secret Wish** — your real name is never asked for or stored; your wish appears on the wall under a random codename.
- **Open Wish** — your name appears with your wish, and share/copy-link buttons are always shown.
- Wishes open as sealed cards. An optional wishlist item and optional song can be attached; songs come from YouTube or Apple Music search or pasted YouTube/Spotify/Apple Music track links.

## Tech stack

- Vite + React (JavaScript/JSX) + React Router
- Tailwind CSS v4 + shadcn/ui (Base UI, Vega preset), neo-brutalist design
- Supabase (Postgres + Row Level Security) — setup pending
- OxLint

## Getting started

Prerequisites: Node.js (current LTS) and npm.

```bash
npm install
cp .env.example .env.local   # then fill in your Supabase values
npm run dev
```

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Production build |
| `npm run lint` | Run OxLint |

## Environment variables

| Variable | Required | Notes |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Yes (when data layer lands) | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Yes (when data layer lands) | Anon/public key only — never the service_role key |
| `VITE_YOUTUBE_API_KEY` | No (search falls back to paste-a-link; Apple Music search is keyless) | Public in the bundle; restrict by HTTP referrer and to YouTube Data API v3 |

`.env.local` is git-ignored; never commit real values.

## Project structure

```text
src/pages/       Route pages (Home, CreateWish, WishPage, Wall)
src/components/  home/ sections, layout/ chrome, create/ form, song/ card rows, ui/ shadcn
src/hooks/       Form state (useCreateWishForm), song search (useSongSearch)
src/lib/         Supabase client, style constants, validation, helpers, songs/ public layer, youtube/, spotify/, and itunes/ providers
api/itunes/      Vercel functions (search.js, lookup.js) proxying Apple's metadata endpoints same-origin (dev uses the Vite proxy)
```

See `SPEC.md` (product), `ARCHITECTURE.md` (technical), and `DESIGN.md` (visual) for the full plan.

## Credits

- Hero illustrations (`src/assets/illustrations/decorate-animated.svg`, `santa-claus-animated.svg`, `cat-human-animated.svg`) are from [GetIllustrations](https://getillustrations.com/); animations by [SketchValley](https://sketchvalley.com/).
- The Listen on Apple Music badge (`src/assets/icons/listen-on-apple-music.svg`) is Apple's official artwork, stored unmodified. Usage follows Apple's [Apple Music Identity Guidelines](https://www.apple.com/itunes/marketing-on-music/identity-guidelines.html).
