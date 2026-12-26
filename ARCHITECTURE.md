# PaskoWish — Architecture

## Stack (locked)

- Vite + React (JavaScript/JSX, not TypeScript) + React Router
- Tailwind CSS v4 via `@tailwindcss/vite`
- shadcn/ui — Base UI library, Vega preset — restyled neo-brutalist (see `DESIGN.md`)
- Supabase: Postgres + Row Level Security
- OxLint for linting (no ESLint)
- Deploy target: Vercel free tier; SPA rewrite to `index.html` for deep links (`vercel.json`)

## Routes

| Route      | Purpose                                          |
| ---------- | ------------------------------------------------ |
| `/`        | Home: hero, countdown, features, how it works, audience, FAQ, CTA, footer |
| `/privacy` | Privacy Policy (plain-language legal page)        |
| `/terms`   | Terms of Service (plain-language legal page)      |
| `/create`  | Create form; "Wish created" dialog after submit  |
| `/w/:slug` | Wall with the shared wish modal auto-opened     |
| `/wall`    | All wishes, recipient-name search                |

## Data model (2 tables)

`wishes`

| Column              | Type        | Notes                                                |
| ------------------- | ----------- | ---------------------------------------------------- |
| `id`                | uuid PK     |                                                      |
| `slug`              | text unique | Short random slug in the share URL                   |
| `mode`              | text        | `secret` or `open` (check constraint)                |
| `recipient_name`    | text        | Required                                             |
| `sender_name`       | text null   | Required by UI for Open; always null for Secret      |
| `codename`          | text null   | Generated for Secret only                            |
| `message`           | text        | Required, max 1000 chars (DB check)                  |
| `theme`             | text        | Named theme key only, never raw user colors          |
| `song_provider`     | text null   | Optional song; `youtube`, `spotify`, or `itunes`    |
| `song_id`           | text null   | All five song columns null, or valid provider ID (DB check below) |
| `song_title`        | text null   | Saved title snapshot for wall cards                  |
| `song_artist`       | text null   | Saved artist snapshot for wall cards                 |
| `song_thumbnail`    | text null   | Saved `https?://` artwork snapshot                   |
| `created_at`        | timestamptz | Default `now()`                                      |

`wishlist_items`

| Column       | Type                                    | Notes                                  |
| ------------ | --------------------------------------- | -------------------------------------- |
| `id`         | uuid PK                                 |                                        |
| `wish_id`    | uuid FK → `wishes.id` on delete cascade |                                        |
| `item_name`  | text                                    | Required                               |
| `price_note` | text null                               | Optional digits only, e.g. "500"       |
| `sort_order` | int                                     | Display order; max one item per wish (unique) |

No `is_public` column: in v1 every wish is on the wall. Song check: all five song columns null, or provider with valid ID and non-empty title, artist, and `https?://` thumbnail. `supabase/migrations/` holds the schema, constraints, indexes, RLS, and grants.

## Identity and slugs

- Slug: short random alphanumeric (8–10 chars), unique; retry generation on collision.
- Codename (Secret only): random name from the curated Tagalog, English, or Gen Z list, a display label only, not a unique key.
- Secret rule: `sender_name` must be null in the database, not merely hidden in UI.

## Security (Supabase RLS)

- Enable RLS on both tables; anon has select plus column-scoped insert only, never update or delete.
- Never expose the `service_role` key in frontend code; only the anon/publishable key.
- Enforce length limits with DB check constraints, not only client validation.
- Spam basics in v1: length limits and DB constraints; add Turnstile only if spam appears.

## Frontend structure

```text
src/main.jsx (BrowserRouter), src/App.jsx (routes)
src/pages/ (Home, CreateWish, Wall, PrivacyPolicy, TermsOfService)
src/components/ (home/ sections, layout/ chrome, create/ form, wish/ cards and modal, song/ card rows, icons/ custom icons, ui/ shadcn)
src/hooks/ (useCreateWishForm, useSongSearch, useWallWishes, useWishBySlug, draft and notice helpers)
src/lib/ (codename, countdown, themes, wishValidation; supabase/client.js, wishes/ public layer; songs/ public layer, youtube/, spotify/, and itunes/ providers)
```

Rules:

- Home and Wall use `HomeLayout` (persistent Header and Footer; only body content swaps). Create and legal pages render bare inside `SubpageShell`: no header, no footer, its own Home button.
- Supabase access is layered: `lib/supabase/client.js` is the only file reading env vars and creating the client; `lib/wishes/repository.js` owns PostgREST queries/inserts; `lib/wishes/service.js` owns validation, trimming, slug retries, and atomic nested wish + item insert; `lib/wishes/mapper.js` isolates DB columns from app shape; `lib/wishes/slug.js` generates slugs. Components and hooks import only `@/lib/wishes`, never the client.
- All song access goes through `lib/songs/` only: canonical `{ provider, id, title, artist, thumbnail }`; YouTube search uses Data API v3 (key, referrer-restricted), iTunes search uses the keyless Search API (PH storefront; Apple search omits explicit tracks, so missing titles fall back to artist lookup; no key), pasted YouTube/Spotify/Apple Music links resolve keylessly (Spotify track links only, no Spotify search or login). iTunes metadata endpoints are proxied same-origin (`/api/itunes/search`, `/api/itunes/lookup`) via the Vite dev/preview proxy and `api/itunes/search.js` + `api/itunes/lookup.js` on Vercel so Apple's intermittent `musics://` redirect for browser/mobile User-Agents never reaches fetch; preview audio still streams directly from Apple's CDN. Every iTunes API call shares a ~20/min client guard with a 2s search cooldown and no per-session cap; local cooldown/tab-limit stops surface immediately without spending YouTube quota. The Vercel proxy briefly caches public Apple metadata (5 min fresh, 30 min stale), coalesces identical in-flight requests, marks successful 200s CDN-cacheable, and caps upstream calls per warm search/lookup instance (10 and 8/min) before serving stale data or returning 429. Picker search is Apple Music first; YouTube runs only when Apple fails upstream or returns no results, and a YouTube quota error blocks further attempts in that tab for an hour. A failed Apple call shows fallback results with a muted notice; an empty Apple result falls back silently. Idle artist suggestions come from a static curated `lib/songs/popularArtists.js` pool (37 artists with local thumbnails): each open/clear shuffles and picks 12 in two compact scrollable rows, never the same lineup twice in a row, with no API calls, and clicking one runs the normal search. Picker previews resolve through the song layer (YouTube embed expands in its row; iTunes 30-second clip plays in a pinned gold panel above the results with custom play/pause and decorative bars, looked up on click, never stored, with Apple's official Listen on Apple Music SVG badge linked to the track and "provided courtesy of iTunes" attribution). Store `song_provider`, `song_id`, `song_title`, `song_artist`, and `song_thumbnail`; preview audio URLs are resolved at click and never stored. Wall cards are fixed-height compact previews (From/To, mode badge, 3-line message clamp, passive song strip with no share button or playback, `created_at` date + time centered below the song); clicking one opens a floating modal (max-width ~34rem base; on desktop from `lg`, short messages stay 34rem and long messages widen to 48rem, no X; backdrop/Escape closes) with the full message, item, song area, and a footer with date/time centered below the song plus a tiny share icon that copies the wish `/w/:slug` link (iTunes audio autoplay via lookup with artwork, title, progress, play/pause, no Apple badge/attribution in the wall modal; YouTube embed autoplay; Spotify display-only). One preview at a time, stopped on close; Card Preview stays non-interactive and date-only. `/w/:slug` loads the wish via `getWishBySlug`, renders the wall, and auto-opens that wish in the same modal; closing returns to `/wall`. If the browser blocks unmuted autoplay on a fresh page (`NotAllowedError`), the wall player shows "Tap anywhere to play" and starts on the first click/key press inside the dialog.

## Environment variables (names only, no secrets in repo)

`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_YOUTUBE_API_KEY`

`.env.local` must stay git-ignored and uncommitted. The YouTube key is public in the bundle; restrict it by HTTP referrer and to the YouTube Data API v3.

## Known limitations (accepted for v1)

- Plain Vite SPA: Messenger/Facebook previews are generic (rich previews need a serverless/OG step, v2); every posted wish is public on the wall.
- Codename/slug uniqueness is probabilistic; DB constraints are the backstop.

## Build order

Scaffold/router/tokens → Supabase client, schema, RLS → create flow → wall/search + shared `/w/:slug` modal + countdown → lint/build check, deploy.
