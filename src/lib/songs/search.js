import { searchItunesSongs } from "../itunes";
import { searchYouTubeSongs } from "../youtube";
import { SONG_PROVIDERS } from "./config";
import { SongSearchError } from "./errors";
import { normalizeSong } from "./song";

function normalizeSongs(songs) {
  return songs.map(normalizeSong).filter(Boolean);
}

// Apple Music first. YouTube is a fallback only: it is called when Apple fails
// or returns no songs, so YouTube's quota never interrupts Apple search.
export async function searchSongs(rawQuery) {
  let appleSongs = [];
  let appleError = null;

  try {
    appleSongs = normalizeSongs(await searchItunesSongs(rawQuery));
  } catch (error) {
    // Local cooldown/per-tab guards should surface immediately; only real
    // upstream failures should spend YouTube's tiny daily quota.
    if (error instanceof SongSearchError && error.local) throw error;
    appleError = error;
  }

  if (!appleError && appleSongs.length > 0) {
    return { songs: appleSongs, unavailable: [] };
  }

  let youtubeSongs = [];
  let youtubeError = null;

  try {
    youtubeSongs = normalizeSongs(await searchYouTubeSongs(rawQuery));
  } catch (error) {
    youtubeError = error;
  }

  if (appleError && youtubeError) {
    throw appleError;
  }

  const unavailable = [];
  if (appleError) unavailable.push(SONG_PROVIDERS.ITUNES);
  if (youtubeError) unavailable.push(SONG_PROVIDERS.YOUTUBE);

  return {
    songs: [...appleSongs, ...youtubeSongs],
    unavailable,
  };
}
