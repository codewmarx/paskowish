-- PaskoWish v1 schema.
-- Run once in the Supabase SQL Editor on a fresh project.

create table public.wishes (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique
    check (slug ~ '^[A-Za-z0-9]{8,10}$'),
  mode text not null
    check (mode in ('open', 'secret')),
  recipient_name text not null
    check (char_length(btrim(recipient_name)) between 1 and 20),
  sender_name text,
  codename text,
  message text not null
    check (char_length(btrim(message)) between 4 and 1000),
  theme text not null
    check (theme in (
      'classic', 'candy', 'pine', 'gold', 'frost', 'slate',
      'ube', 'cocoa', 'parol', 'cranberry', 'blue', 'cornflower'
    )),
  song_provider text,
  song_id text,
  song_title text,
  song_artist text,
  song_thumbnail text,
  created_at timestamptz not null default now(),
  constraint wishes_mode_identity_check check (
    (mode = 'secret'
      and sender_name is null
      and codename is not null
      and char_length(btrim(codename)) between 1 and 40)
    or
    (mode = 'open'
      and sender_name is not null
      and char_length(btrim(sender_name)) between 1 and 20
      and codename is null)
  ),
  constraint wishes_song_check check (
    (song_provider is null
      and song_id is null
      and song_title is null
      and song_artist is null
      and song_thumbnail is null)
    or
    (
      song_title is not null
      and char_length(btrim(song_title)) between 1 and 500
      and song_artist is not null
      and char_length(btrim(song_artist)) between 1 and 500
      and song_thumbnail is not null
      and song_thumbnail ~ '^https?://'
      and char_length(song_thumbnail) <= 1000
      and (
        (song_provider = 'youtube' and song_id ~ '^[A-Za-z0-9_-]{11}$')
        or (song_provider = 'spotify' and song_id ~ '^[A-Za-z0-9]{22}$')
        or (song_provider = 'itunes' and song_id ~ '^[0-9]{1,12}$')
      )
    )
  )
);

create index wishes_created_at_idx on public.wishes (created_at desc);
create index wishes_recipient_name_idx on public.wishes (lower(recipient_name));

create table public.wishlist_items (
  id uuid primary key default gen_random_uuid(),
  wish_id uuid not null references public.wishes(id) on delete cascade,
  item_name text not null
    check (char_length(btrim(item_name)) between 4 and 20),
  price_note text
    check (price_note is null or price_note ~ '^[0-9]{1,10}$'),
  sort_order integer not null default 0
    check (sort_order >= 0),
  constraint wishlist_items_one_per_wish unique (wish_id)
);

alter table public.wishes enable row level security;
alter table public.wishlist_items enable row level security;

revoke all on public.wishes from anon, authenticated;
revoke all on public.wishlist_items from anon, authenticated;
grant usage on schema public to anon;

grant select on public.wishes to anon;
grant insert (
  slug, mode, recipient_name, sender_name, codename, message, theme,
  song_provider, song_id, song_title, song_artist, song_thumbnail
) on public.wishes to anon;
grant select on public.wishlist_items to anon;
grant insert (wish_id, item_name, price_note)
  on public.wishlist_items to anon;

create policy "wishes are publicly readable"
  on public.wishes for select
  to anon
  using (true);

create policy "anyone can create a wish"
  on public.wishes for insert
  to anon
  with check (true);

create policy "wishlist items are publicly readable"
  on public.wishlist_items for select
  to anon
  using (true);

-- PostgREST inserts the nested item in the same statement as its wish, so the
-- parent row is not visible to a subquery here. The foreign key guarantees a
-- valid parent; v1 has no accounts, so inserts stay public like wishes.
create policy "anyone can add a wishlist item"
  on public.wishlist_items for insert
  to anon
  with check (true);
