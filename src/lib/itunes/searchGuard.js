import { SONG_ERROR, SongSearchError } from "../songs/errors";
import { ITUNES_LIMITS } from "./config";
import {
  incrementItunesSearchCount,
  readItunesSearchCount,
} from "./storage";

let lastSearchAt = 0;

// Per-tab burst guard mirroring YouTube's; Apple's per-client rate limit
// remains the real ceiling.
export function beginItunesSearch() {
  const now = Date.now();

  if (now - lastSearchAt < ITUNES_LIMITS.cooldownMs) {
    throw new SongSearchError(SONG_ERROR.COOLDOWN);
  }

  if (readItunesSearchCount() >= ITUNES_LIMITS.sessionLimit) {
    throw new SongSearchError(SONG_ERROR.SESSION);
  }

  lastSearchAt = now;
}

export function completeItunesSearch() {
  incrementItunesSearchCount();
}
