import { searchYouTubeSongs } from "../youtube";
import { normalizeSong } from "./song";

export async function searchSongs(rawQuery) {
  const results = await searchYouTubeSongs(rawQuery);
  return results.map(normalizeSong).filter(Boolean);
}
