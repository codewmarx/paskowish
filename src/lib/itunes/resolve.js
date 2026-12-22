import { SONG_PROVIDERS } from "../songs/config";
import { SongSearchError } from "../songs/errors";
import { ITUNES_ENDPOINTS, ITUNES_LOOKUP_PARAMS } from "./config";
import { isValidItunesId, itunesArtworkUrl } from "./parse";
import {
  itunesErrorKind,
  itunesUrl,
  requestItunesJson,
} from "./request";

export async function lookupItunesTrack(trackId) {
  if (!isValidItunesId(trackId)) return null;

  const url = itunesUrl(ITUNES_ENDPOINTS.lookup, {
    ...ITUNES_LOOKUP_PARAMS,
    id: trackId,
  });

  const result = await requestItunesJson(url);

  if (!result.ok) {
    if (result.status === 400 || result.status === 404) return null;
    throw new SongSearchError(itunesErrorKind(result.status));
  }

  const items = Array.isArray(result.data?.results) ? result.data.results : [];
  return (
    items.find(
      (item) => item.kind === "song" && String(item.trackId) === trackId,
    ) ?? null
  );
}

// Resolves a pasted link ID; preview availability is checked at play time.
export async function resolveItunesTrack(trackId) {
  if (!isValidItunesId(trackId)) return null;

  const item = await lookupItunesTrack(trackId);
  if (!item) return null;

  const title = typeof item.trackName === "string" ? item.trackName.trim() : "";
  const artist = typeof item.artistName === "string" ? item.artistName.trim() : "";
  const thumbnail = itunesArtworkUrl(item.artworkUrl100);

  if (!title || !thumbnail) return null;

  return {
    provider: SONG_PROVIDERS.ITUNES,
    id: trackId,
    title,
    artist: artist || "iTunes",
    thumbnail,
  };
}
