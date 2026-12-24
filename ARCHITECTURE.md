# PaskoWish — Architecture

## Stack (locked)

- Vite + React (JavaScript/JSX, not TypeScript) + React Router
- Tailwind CSS v4 via `@tailwindcss/vite`
- shadcn/ui — Base UI library, Vega preset — restyled neo-brutalist (see `DESIGN.md`)
- Supabase: Postgres + Row Level Security (setup deferred until build phase)
- OxLint for linting (no ESLint)
- Deploy target: Vercel free tier; SPA rewrite to `index.html` for deep links (`vercel.json`)

## Routes

| Route      | Purpose                                          |
| ---------- | ------------------------------------------------ |
| `/`        | Home: hero, countdown, features, how it works, audience, FAQ, CTA, footer |
| `/privacy` | Privacy Policy (plain-language legal page)        |
| `/terms`   | Terms of Service (plain-language legal page)      |
| `/create`  | Create Secret or Open wish                       |
| `/w/:slug` | Single shareable wish page (sealed gift reveal)  |
| `/wall`    | All wishes, recipient-name search, Surprise Me   |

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
| `song_id`           | text null   | Both null, or 11-char YouTube / 22-char Spotify / numeric iTunes ID (DB check below) |
| `show_share_button` | boolean     | Secret toggle; Open is always effectively true in UI |
| `created_at`        | timestamptz | Default `now()`                                      |

`wishlist_items`

| Column       | Type                                    | Notes                                  |
| ------------ | --------------------------------------- | -------------------------------------- |
| `id`         | uuid PK                                 |                                        |
| `wish_id`    | uuid FK → `wishes.id` on delete cascade |                                        |
| `item_name`  | text                                    | Required                               |
| `item_link`  | text null                               | Optional                               |
| `price_note` | text null                               | Optional digits only, e.g. "500"       |
| `sort_order` | int                                     | Display order; max one item (form now, DB trigger later) |

No `is_public` column: in v1 every wish is on the wall. Song check: both null, or `youtube` with `^[A-Za-z0-9_-]{11}$`, or `spotify` with `^[A-Za-z0-9]{22}$`, or `itunes` with `^\d{1,12}$`.

## Identity and slugs

- Slug: short random alphanumeric (8–10 chars), unique; retry generation on collision.
- Codename (Secret only): random name from the curated Tagalog, English, or Gen Z list, a display label only, not a unique key.
- Secret rule: `sender_name` must be null in the database, not merely hidden in UI.

## Security (Supabase RLS)

- Enable RLS on both tables; anon may insert and read what wall/wish pages need, never update or delete.
- Never expose the `service_role` key in frontend code; only the anon/publishable key.
- Enforce length limits with DB check constraints, not only client validation.
- Spam basics in v1: honeypot field, length limits; add Turnstile only if spam appears.

## Frontend structure

```text
src/main.jsx (BrowserRouter), src/App.jsx (routes)
src/pages/ (Home, CreateWish, Wall, PrivacyPolicy, TermsOfService; WishPage next)
src/components/ (home/ sections, layout/ chrome, create/ form, song/ card rows, ui/ shadcn)
src/hooks/ (useCreateWishForm, useSongSearch)
src/lib/ (codename, countdown, themes, wishValidation; songs/ public layer, youtube/, spotify/, and itunes/ providers)
```

Rules:

- Home uses `HomeLayout` (Header nav). Every other page renders bare inside `SubpageShell`: no header, no footer, its own Home button.
- One Supabase client in `lib/supabaseClient.js` (from env vars); creation inserts the wish, then its items. Sealed/open state is browser-only, nothing extra stored.
- All song access goes through `lib/songs/` only: canonical `{ provider, id, title, artist, thumbnail }`; YouTube search uses Data API v3 (key, referrer-restricted), iTunes search uses the keyless Search API (PH storefront; Apple search omits explicit tracks, so missing titles fall back to artist lookup; no key), pasted YouTube/Spotify/Apple Music links resolve keylessly (Spotify track links only, no Spotify search or login). iTunes metadata endpoints are proxied same-origin (`/api/itunes/search`, `/api/itunes/lookup`) via the Vite dev/preview proxy and `api/itunes/search.js` + `api/itunes/lookup.js` on Vercel so Apple's intermittent `musics://` redirect for browser/mobile User-Agents never reaches fetch; preview audio still streams directly from Apple's CDN. Every iTunes API call shares a ~20/min client guard with a 2s search cooldown and no per-session cap. Picker search is Apple Music first; YouTube runs only when Apple fails or returns no results. A failed Apple call shows fallback results with a muted notice; an empty Apple result falls back silently. Idle artist suggestions come from a static curated `lib/songs/popularArtists.js` pool (37 artists with local thumbnails): each open/clear shuffles and picks 12 in two compact scrollable rows, never the same lineup twice in a row, with no API calls, and clicking one runs the normal search. Picker previews resolve through the song layer (YouTube embed expands in its row; iTunes 30-second clip plays in a pinned gold panel above the results with custom play/pause and decorative bars, looked up on click, never stored, with Apple's official Listen on Apple Music SVG badge linked to the track and "provided courtesy of iTunes" attribution). Store `song_provider` and `song_id`; wall shows a badge only. Wish-page playback is not built yet; iTunes previews are promotional only (badge/attribution required, never wall/background autoplay).

## Environment variables (names only, no secrets in repo)

`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_YOUTUBE_API_KEY`

`.env.local` must stay git-ignored and uncommitted. The YouTube key is public in the bundle; restrict it by HTTP referrer and to the YouTube Data API v3.

## Known limitations (accepted for v1)

- Plain Vite SPA: Messenger/Facebook previews are generic (rich previews need a serverless/OG step, v2); hiding the share button does not remove the URL from the address bar.
- Codename/slug uniqueness is probabilistic; DB constraints are the backstop.

## Build order

Scaffold/router/tokens → Supabase client, schema, RLS → create flow → wish page + gift reveal → wall/search/Surprise Me + countdown → lint/build check, deploy.
