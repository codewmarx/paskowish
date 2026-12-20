import { SONG_ERROR, SongSearchError } from "../songs/errors";
import { YOUTUBE_LIMITS } from "./config";
import { incrementSearchCount, readSearchCount } from "./storage";

let lastSearchAt = 0;

// Client-side burst guard. It limits this tab, not abuse across visitors;
// the YouTube project quota is the real ceiling.
export function beginSearch() {
  const now = Date.now();

  if (now - lastSearchAt < YOUTUBE_LIMITS.cooldownMs) {
    throw new SongSearchError(SONG_ERROR.COOLDOWN);
  }

  if (readSearchCount() >= YOUTUBE_LIMITS.sessionLimit) {
    throw new SongSearchError(SONG_ERROR.SESSION);
  }

  lastSearchAt = now;
}

export function completeSearch() {
  incrementSearchCount();
}
