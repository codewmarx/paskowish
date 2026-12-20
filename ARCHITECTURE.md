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
| `/`        | Home: hero, countdown, Still Pasko story, how it works, audience, FAQ, CTA, footer |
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
| `message`           | text        | Required, max 500 chars (DB check)                   |
| `hint`              | text null   | Optional, max 80 chars (DB check)                    |
| `theme`             | text        | Named theme key only, never raw user colors          |
| `song_provider`     | text null   | Optional song; `youtube` or `spotify`               |
| `song_id`           | text null   | Both null, or 11-char YouTube / 22-char Spotify ID (DB check below) |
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

No `is_public` column: in v1 every wish is on the wall. Song check: both null, or `youtube` with `^[A-Za-z0-9_-]{11}$`, or `spotify` with `^[A-Za-z0-9]{22}$`.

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
src/pages/ (Home, CreateWish, Wall; WishPage next)
src/components/ (home/ sections, layout/ chrome, create/ form, song/ card rows, ui/ shadcn)
src/hooks/ (useCreateWishForm, useSongSearch)
src/lib/ (codename, countdown, themes, wishValidation; songs/ public layer, youtube/ and spotify/ providers)
```

Rules:

- Home uses `HomeLayout` (Header nav). Every other page renders bare inside `SubpageShell`: no header, no footer, its own Home button.
- One Supabase client in `lib/supabaseClient.js` (from env vars); creation inserts the wish, then its items. Sealed/open state is browser-only, nothing extra stored.
- All song access goes through `lib/songs/` only: canonical `{ provider, id, title, artist, thumbnail }`; YouTube search uses Data API v3 (key, referrer-restricted), pasted YouTube/Spotify links use keyless oEmbed (Spotify track links only, no search or login). Store `song_provider` and `song_id`; wish page embeds click-to-play, wall shows a badge only.

## Environment variables (names only, no secrets in repo)

`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_YOUTUBE_API_KEY`

`.env.local` must stay git-ignored and uncommitted. The YouTube key is public in the bundle; restrict it by HTTP referrer and to the YouTube Data API v3.

## Known limitations (accepted for v1)

- Plain Vite SPA: Messenger/Facebook previews are generic (rich previews need a serverless/OG step, v2); hiding the share button does not remove the URL from the address bar.
- Codename/slug uniqueness is probabilistic; DB constraints are the backstop.

## Build order

Scaffold/router/tokens → Supabase client, schema, RLS → create flow → wish page + gift reveal → wall/search/Surprise Me + countdown → lint/build check, deploy.
