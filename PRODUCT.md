# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Filipinos at home and abroad, mostly on phones, sending a Christmas wish to someone they care about: a crush, a best friend, family, a teacher, or a Secret Santa exchange. They want to post it in under a minute and share it by Messenger link or find it on the public wall.

## Product Purpose

PaskoWish lets anyone create a Christmas message with an optional one-item wishlist, share it by link, and browse every wish on a public wall. The loop is create a wish, send or post it, recipient opens it, recipient creates their own. Success means a wish posted in either mode is reachable both by its shared link and on the wall.

## Positioning

Secret or Open, always on a public wall. In Secret mode the sender's real name is never asked for or stored, only an auto-generated codename. In Open mode the sender's name shows with the wish. Either way the wish lands on a searchable public wall and can be shared as a sealed gift link. Generic e-cards have neither mode choice nor a public wall.

## Operating Context

Christmas season in the Philippines and among overseas Filipinos. Shared mostly through Messenger links and screenshots of the wall. Creation is anonymous with no accounts. Full flows and homepage sections live in `SPEC.md`.

## Capabilities and Constraints

- v1 only: no accounts, editing, deleting, image uploads, comments, likes, payments, or private link-only wishes.
- Every wish appears on the public wall. Secret mode hides the sender name in the database, not just in the UI; copy never promises total untraceability.
- Optional song picker on create: one song per wish, YouTube or Apple Music (iTunes) by search or link paste, Spotify by pasting a track link; the saved song snapshot (thumbnail, title, artist) appears on compact wall cards and plays when the card opens in the floating expanded view, through the song layer.
- Stack is locked: Vite, React JSX (no TypeScript), React Router, Tailwind CSS v4, Base UI shadcn, Supabase Postgres, OxLint, Vercel.
- No new dependencies without need. Docs stay short, one fact per file.
- Open decisions: final codename word lists, what the countdown shows after Dec 25.

## Brand Commitments

- Friendly, playful, never corporate, glossy, or glassy. Filipino Christmas flavor in content: Simbang Gabi codenames and public wall wishes.
- Visual identity is defined in `DESIGN.md` (neo-brutalist Christmas, flat colors, hard offset shadows, Sora and Geist).

## Evidence on Hand

- `SPEC.md`: flows, homepage sections, MVP features, acceptance criteria.
- `ARCHITECTURE.md`: routes, data model, security rules.
- `DESIGN.md`: colors, type, shape, component rules.
- Live routes: `/` home, `/create` form, `/wall` public wall with Supabase data, `/w/:slug` shared link that opens the wall with that wish modal already open. No fake testimonials or stats are used anywhere; keep it that way.

## Product Principles

1. One minute to post; no signup, no ceremony.
2. Honest anonymity: hide the name, never lie about what is hidden.
3. Every wish is public and findable; sharing is always available.
4. Playful on the surface, strict about privacy underneath.
5. One loud action per screen leads the rest.

## Accessibility & Inclusion

- Touch targets: WCAG 2.5.8 minimum (24px), with 44px hit areas on compact actions; form labels always visible, never placeholder-only.
- Visible focus rings on all controls; never remove outlines.
- Respect `prefers-reduced-motion` for snowfall and reveal animations.
- Mobile-first; wall grid collapses to one column.
