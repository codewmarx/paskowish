import { SONG_ERROR, SongSearchError } from "../songs/errors";
import { ITUNES_LIMITS } from "./config";

let lastSearchAt = 0;

// Per-tab burst guard; Apple's per-minute limit in request.js remains the real
// ceiling, with no artificial per-session search cap.
export function beginItunesSearch() {
  const now = Date.now();

  if (now - lastSearchAt < ITUNES_LIMITS.cooldownMs) {
    throw new SongSearchError(SONG_ERROR.COOLDOWN, { local: true });
  }

  lastSearchAt = now;
}
