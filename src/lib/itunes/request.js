import { SONG_ERROR, SongSearchError } from "../songs/errors";
import { requestJson } from "../songs/request";
import { ITUNES_LIMITS } from "./config";

const requestTimes = [];

function pruneRequests(now) {
  while (
    requestTimes.length > 0 &&
    now - requestTimes[0] >= ITUNES_LIMITS.minuteWindowMs
  ) {
    requestTimes.shift();
  }
}

export function itunesErrorKind(status) {
  if (status === 403 || status === 429) return SONG_ERROR.QUOTA;
  if (status >= 500) return SONG_ERROR.NETWORK;
  return SONG_ERROR.REQUEST;
}

export function itunesUrl(endpoint, params) {
  const url = new URL(endpoint, window.location.origin);
  url.search = new URLSearchParams(params).toString();
  return url;
}

// All iTunes API calls (search and lookup) share Apple's ~20 calls/minute
// per-client budget. `beforeSend` runs after the budget check, so a local
// guard rejection doesn't consume a slot or advance a cooldown.
export async function requestItunesJson(url, beforeSend) {
  const now = Date.now();
  pruneRequests(now);

  if (requestTimes.length >= ITUNES_LIMITS.minuteLimit) {
    throw new SongSearchError(SONG_ERROR.QUOTA, { local: true });
  }

  beforeSend?.();
  requestTimes.push(now);

  return requestJson(url, ITUNES_LIMITS.timeoutMs);
}
