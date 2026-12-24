function mapSong(row) {
  if (!row.song_provider || !row.song_id) return null;

  return {
    provider: row.song_provider,
    id: row.song_id,
    title: row.song_title ?? "",
    artist: row.song_artist ?? "",
    thumbnail: row.song_thumbnail ?? "",
  };
}

function mapItem(rows) {
  if (!Array.isArray(rows) || rows.length === 0) return null;

  const [item] = [...rows].sort(
    (left, right) => (left.sort_order ?? 0) - (right.sort_order ?? 0),
  );

  if (!item?.item_name) return null;

  return {
    name: item.item_name,
    price: item.price_note ?? "",
  };
}

export function mapWishRow(row) {
  if (!row) return null;

  return {
    id: row.id,
    slug: row.slug,
    mode: row.mode,
    recipient: row.recipient_name ?? "",
    sender: row.sender_name ?? "",
    codename: row.codename ?? "",
    message: row.message ?? "",
    themeKey: row.theme ?? "blue",
    song: mapSong(row),
    item: mapItem(row.wishlist_items),
    createdAt: row.created_at ?? null,
  };
}

export function mapWishInsert(wish, slug) {
  const row = {
    slug,
    mode: wish.mode,
    recipient_name: wish.recipient,
    sender_name: wish.mode === "secret" ? null : wish.sender,
    codename: wish.mode === "secret" ? wish.codename : null,
    message: wish.message,
    theme: wish.themeKey,
    song_provider: wish.song?.provider ?? null,
    song_id: wish.song?.id ?? null,
    song_title: wish.song?.title ?? null,
    song_artist: wish.song?.artist ?? null,
    song_thumbnail: wish.song?.thumbnail ?? null,
  };

  if (wish.item) {
    row.wishlist_items = [
      {
        item_name: wish.item.name,
        price_note: wish.item.price || null,
      },
    ];
  }

  return row;
}
