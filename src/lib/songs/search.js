import { searchItunesSongs } from "../itunes";
import { searchYouTubeSongs } from "../youtube";
import { SONG_PROVIDERS } from "./config";
import { normalizeSong } from "./song";

// Apple Music first, then YouTube. One provider failing never blocks the other;
// the caller gets the failed providers so it can explain a fallback list.
export async function searchSongs(rawQuery) {
  const providers = [SONG_PROVIDERS.ITUNES, SONG_PROVIDERS.YOUTUBE];
  const settled = await Promise.allSettled([
    searchItunesSongs(rawQuery),
    searchYouTubeSongs(rawQuery),
  ]);

  const fulfilled = settled.filter((entry) => entry.status === "fulfilled");
  if (fulfilled.length === 0) {
    throw settled[0].reason;
  }

  const merged = fulfilled.flatMap((entry) => entry.value);
  const songs = merged.map(normalizeSong).filter(Boolean);
  const unavailable = providers.filter(
    (_, index) => settled[index].status === "rejected",
  );

  return { songs, unavailable };
}
