# PaskoWish

Create and share a Christmas message and optional wishlist by link, and browse all wishes on a public wall. No login needed.

**Status:** MVP flows are built and deployed on Vercel: homepage, create form with live preview and song picker, public wall with recipient search and expanded-card modal, `/w/:slug` shared links, and Supabase-backed storage.

## How it works

- **Secret Wish** — your real name is never asked for or stored; your wish appears on the wall under a random codename.
- **Open Wish** — your name appears with your wish, and the copy-link share icon is always shown on the wish's wall modal.
- **Wall** — every wish is public; compact fixed-height cards open a floating modal with the full message, wishlist item, song playback, date/time, and a share-link icon for `/w/:slug`.
- An optional wishlist item and optional song can be attached; songs come from YouTube or Apple Music search or pasted YouTube/Spotify/Apple Music track links.

## Tech stack

- Vite + React (JavaScript/JSX) + React Router
- Tailwind CSS v4 + shadcn/ui (Base UI, Vega preset), neo-brutalist design
- Supabase (Postgres + Row Level Security)
- OxLint

## Getting started

Prerequisites: Node.js (current LTS) and npm.

```bash
npm install
cp .env.example .env.local   # then fill in your Supabase values
npm run dev
```

If you are using a fresh Supabase project, run `supabase/migrations/20261224120000_init.sql` in the Supabase SQL Editor before creating wishes.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Production build |
| `npm run lint` | Run OxLint |

## Environment variables

| Variable | Required | Notes |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Yes | Supabase project URL (base `https://<ref>.supabase.co`, no `/rest/v1`) |
| `VITE_SUPABASE_ANON_KEY` | Yes | Anon/publishable key only — never the service_role key |
| `VITE_YOUTUBE_API_KEY` | No | YouTube Data API v3 search key; public in the bundle, so restrict by HTTP referrer and to YouTube Data API v3 |

`.env.local` is git-ignored; never commit real values. Vite bakes `VITE_*` variables into the build, so add them in Vercel and redeploy after changes.

## Deploy on Vercel

1. Import the repository into Vercel (Framework Preset **Vite**, build `npm run build`, output `dist`).
2. Add `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_YOUTUBE_API_KEY` under Project → Settings → Environment Variables for Production (and Preview if needed), then redeploy.
3. `vercel.json` rewrites non-API paths to `index.html` for React Router. `api/itunes/search.js` and `api/itunes/lookup.js` deploy automatically as Vercel Functions; Apple Music/iTunes needs no API key.
4. Restrict the YouTube API key by HTTP referrer to your production domain (and `localhost` for dev) and to YouTube Data API v3 only.

## Project structure

```text
src/pages/       Route pages (Home, CreateWish, Wall, PrivacyPolicy, TermsOfService)
src/components/  home/ sections, layout/ chrome, create/ form, wish/ cards and modal, song/ card rows, ui/ shadcn
src/hooks/       Form state, wall/shared-wish loading, draft notice
src/lib/         Supabase client, wishes/, songs/, themes, validation, helpers
api/itunes/      Vercel functions proxying Apple's metadata endpoints same-origin
supabase/        Database migration (schema, constraints, RLS)
```

See `SPEC.md` (product), `ARCHITECTURE.md` (technical), and `DESIGN.md` (visual) for the full plan.

## Credits

- Hero illustrations (`src/assets/illustrations/decorate-animated.svg`, `santa-claus-animated.svg`, `cat-human-animated.svg`) are from [GetIllustrations](https://getillustrations.com/); animations by [SketchValley](https://sketchvalley.com/).
- The Listen on Apple Music badge (`src/assets/icons/listen-on-apple-music.svg`) is Apple's official artwork, stored unmodified. Usage follows Apple's [Apple Music Identity Guidelines](https://www.apple.com/itunes/marketing-on-music/identity-guidelines.html).
