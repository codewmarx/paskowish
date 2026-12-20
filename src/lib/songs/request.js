import { SONG_ERROR, SongSearchError } from "./errors";

// Shared transport for provider lookups: timeout, JSON parsing, and the
// network error kind. Providers classify HTTP status and payload.
export async function requestJson(url, timeoutMs) {
  let response;
  try {
    response = await fetch(url, {
      signal: AbortSignal.timeout?.(timeoutMs),
    });
  } catch {
    throw new SongSearchError(SONG_ERROR.NETWORK);
  }

  const data = await response.json().catch(() => null);
  return { ok: response.ok, status: response.status, data };
}
