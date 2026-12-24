# PaskoWish — Agent Instructions

## Read first

Read in this order before writing code: `SPEC.md` → `ARCHITECTURE.md` → `DESIGN.md`.
This file (`AGENTS.md`) is the rulebook; the other three are the sources of truth for their topics.

## Project facts

- Folder: `paskowish` inside the user's `React Projects` folder.
- Product: anonymous Christmas message/wishlist sharing with a public wall. Two modes only: Secret and Open.
- Supabase credentials live only in `.env.local` (git-ignored); never assume they exist in the repo.

## Locked stack decisions

- Vite + React **JavaScript/JSX** — no TypeScript, no `tsconfig.json` (keep `jsconfig.json` without `baseUrl`).
- React Router for routing; Tailwind CSS v4 via the Vite plugin.
- shadcn/ui: **Base UI** component library, **Vega** preset, restyled neo-brutalist per `DESIGN.md`.
- Supabase Postgres only (no other services); only `wishes` and `wishlist_items` tables.
- **OxLint**, not ESLint. No ESLint config or dependencies.
- No user accounts/auth in v1. No image uploads, comments, likes, or payments.

## Commands

```bash
npm run dev      # local development (Vite)
npm run build    # production build check
npm run lint     # oxlint src
```

## Code conventions

- Pages in `src/pages/`, shared components in `src/components/`, shadcn components in `src/components/ui/`.
- Supabase access is layered: single client in `src/lib/supabase/client.js` (from `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`); components and hooks import `@/lib/wishes` only (repository raw queries, service validation/slug retries/nested insert, mapper row/card shape); schema lives in `supabase/migrations/`.
- All song access goes through `src/lib/songs/` (import from `@/lib/songs`); providers live in `src/lib/youtube/`, `src/lib/spotify/`, and `src/lib/itunes/` (YouTube search, keyless iTunes Search API, keyless oEmbed/lookup link paste; no Spotify search or login). Components never fetch music APIs directly. The YouTube key is public in the bundle, so restrict it by referrer. iTunes metadata calls use the same-origin `/api/itunes` proxy (Vite dev/preview proxy + `api/itunes/search.js` and `api/itunes/lookup.js` on Vercel); preview audio streams directly from Apple's CDN.
- Import alias `@` → `src/` (Vite alias + `jsconfig.json` paths, no `baseUrl`).
- Store theme keys (`classic`, `candy`, `pine`, `gold`, `frost`, `slate`, `ube`, `cocoa`, `parol`, `cranberry`, `blue`, `cornflower`), never raw user-supplied colors.
- Keep changes small and scoped; prefer editing existing files over new abstractions.
- UI copy in English only in v1.

## Security rules (non-negotiable)

- Never put the Supabase `service_role` key in frontend code or commits.
- Never disable Row Level Security. Anon role: insert + read only, no update/delete.
- Secret mode: `sender_name` must be null in the database — hiding it in UI is not enough.
- Enforce message/item limits in DB constraints as well as form validation.

## Done criteria

- `npm run lint` passes with no OxLint errors.
- `npm run build` succeeds.
- Manual check: create Secret wish (codename only, no real name anywhere), create Open wish (name + share buttons), search wall by recipient, fixed-height wall card opens the floating modal and autoplays its song (iTunes/YouTube; Spotify display-only), audio stops on close, and the small share icon copies/shares a `/w/:slug` link that opens the wall with that wish modal already open.
- `.env.local` is not committed; no secrets in code or docs.

## Documentation rules

- Update a `.md` file only when a product, architecture, or design decision actually changes.
- Keep each doc brief — target under 100 lines. Cut detail instead of adding sections.
- Each fact lives in exactly one doc; link to it instead of repeating it.
- `README.md` has an interim version (pitch, setup, status); expand it after the app builds and deploys so setup steps stay accurate.
