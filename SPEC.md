# PaskoWish — Product Spec

## Pitch

PaskoWish lets anyone create a Christmas message and optional wishlist, share it by link, and browse all wishes on a public wall.
The sharing loop: create a wish → send or post it → recipient opens it → recipient creates their own.

## Modes (only two in v1)

### Secret Wish

- Real sender name is not asked for and not stored (`sender_name` is null).
- Displayed under an auto-generated codename (e.g. `Simbang Gabi`) on the wall and wish page.
- Always shown on the public wall.
- Share-link button is controlled by an optional toggle, default off. If on, copy-link appears.
- Honest wording: "Your name won't be displayed" — never promise total untraceability.

### Open Wish

- Sender enters a From name, displayed with the wish everywhere.
- Always shown on the public wall.
- Share and copy-link buttons are always shown.

There is no Direct/private mode in v1. Every wish appears on the wall.

## Create form (common)

- **To**: recipient name (required, max 20)
- **Message**: required, 4 to 1000 characters
- **Wishlist item**: optional, one per wish; item name required (4 to 20 characters), price note optional, digits only (max 10 digits). Gift idea and price share one row from `sm` up.
- **Song (optional)**: one song per wish, YouTube or Apple Music (iTunes) by search or link paste, Spotify by pasting a track link; stored as provider and ID only. Search is Apple Music (iTunes) first; missing explicit-only titles fall back to an artist-catalog lookup. YouTube runs only when Apple Music fails or returns no results; a failed Apple call shows a muted notice. The idle picker shows 12 shuffled artists from a curated pool of 37 with tiny local avatars in two horizontally scrollable rows, reshuffled on open/clear without API calls or an immediate repeat; clicking an artist runs the normal Apple search. YouTube search results preview on click inside the picker through the official embed; iTunes search results preview a 30-second clip on click in a pinned panel above the results (play/pause only, no segment choice; results scroll beneath), Clicking a result previews it without attaching; Done attaches the previewed song (X cancels), and the picked song shows on a fixed-width button on the form. One preview at a time, no autoplay, playlists, or multiple songs.
- **Reset**: a tiny Reset control under Message appears only when any text field, wishlist item, or song has content; it clears fields, wishlist, song, errors, and the saved draft, regenerates the codename, and keeps mode and theme.
- **Theme**: one named card theme (see `DESIGN.md`)
- **Mode**: Open or Secret, chosen with segmented pills; Open is the default. No share toggle: copy and share are always available after posting.
- **Card Preview**: desktop shows a live preview beside the form, mirroring theme, recipient, message, sender or codename, wishlist item, and song. Below `lg` it sits between the title and the form and scrolls with the page; not interactive.
- **First-visit notice**: once per browser session (`sessionStorage`), a short dialog explains the kindness rule, that long messages scroll inside the card preview, and that Secret mode shows only a codename. The draft-restored toast defers to it and appears on the next load.

Secret mode adds a live codename preview with regenerate. Open mode adds the required From field (max 20).

## User flows

1. **Create** at `/create` → success screen.
   - Secret: confirms posting to the wall under the codename; copy and share controls always available.
   - Open: shows share buttons and notes the wish is also on the wall.
2. **Open a wish** at `/w/:slug`: card starts sealed; tap/click to reveal message, wishlist, and song (click-to-play embed, no autoplay).
3. **Browse the wall**: newest public wishes first, searchable by recipient name.
4. **Surprise Me**: button on the wall opens a random public wish.
5. **Countdown**: homepage shows time remaining until Dec 25.

## Homepage sections (in order)

Hero → Features → How It Works → "Say It Out Loud. Or Keep It Secret." → FAQ → CTA panel → footer.
- **Features**: right-aligned header and a compact phone-mockup showcase after the hero: song picker, live card preview, card themes.
- **Audience section**: one framed panel ("Six ways to say it" with a supporting paragraph) and a black Secret/Open toggle that dims the other mode's cells; all six distinct examples (your crush, Secret Santa exchange, someone you miss, best friend, family & everyone, your list pinned) stay visible in an ink deck with mode badges. Static in v1 — no fake testimonials or stats.
- **FAQ**: dark section, English only, 6 questions: account needed, Secret vs Open (include "don't put your real name in the message"), public visibility, wishlist one item, edit/delete limits, opening via link or wall search.
- **Footer**: brand + tagline, Explore links (Home, Create, Wall, section anchors), Legal links, contact email, copyright bar.
- **Legal pages**: `/privacy` and `/terms`, plain-language versions of how PaskoWish handles data and acceptable use (public wishes, no accounts or edits, browser-local drafts, third-party music services).

## MVP features

- Anonymous creation, no login or accounts
- Secret and Open modes as above
- Sealed gift reveal on wall cards and wish pages
- Public wall with recipient-name search
- Optional wishlist item, copy-link and native share always available
- Optional song (YouTube or Apple Music search or link paste, Spotify track link paste); wish page plays it on click, wall shows a badge only
- Christmas countdown and Surprise Me
- Homepage features showcase, audience section ("Say It Out Loud. Or Keep It Secret."), and dark FAQ section

## Explicit non-goals (v1)

- User accounts, editing, or deleting wishes
- Image uploads, comments, likes/reactions, payments
- Private/link-only wishes
- Guaranteed anonymity beyond hiding the sender name
- Multiple songs, playlists, autoplay, or Spotify search

## Acceptance criteria

- [ ] A wish created in either mode appears on the wall and at `/w/:slug`.
- [ ] Secret wishes never display a real sender name anywhere, including page source responses from the API.
- [ ] Secret codename is shown before submission and is the name displayed after posting.
- [ ] Open wishes show the From name and always show copy/share controls.
- [ ] Wishlist renders only items the creator added; empty wishlists render cleanly.
- [ ] Wall search finds wishes by recipient name; private data of other users is never exposed.

## Parked decisions (do not block MVP)

- Final codename word lists
- What the countdown shows after Dec 25

## Later (v2 candidates, not MVP)

- Thank-you reaction button, PNG download of a wish card, rich Messenger/Facebook link previews
