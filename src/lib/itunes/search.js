import { SONG_PROVIDERS } from "../songs/config";
import { SONG_ERROR, SongSearchError } from "../songs/errors";
import { ITUNES_ENDPOINTS, ITUNES_SEARCH_PARAMS } from "./config";
import { isHttpUrl, isValidItunesId, itunesArtworkUrl } from "./parse";
import {
  itunesErrorKind,
  itunesUrl,
  requestItunesJson,
} from "./request";
import { beginItunesSearch, completeItunesSearch } from "./searchGuard";
import { readItunesSearchCache, writeItunesSearchCache } from "./storage";

// Only tracks with a playable 30-second preview are returned. The preview URL
// is not kept on the song; it is re-resolved by lookup at play time.
function toSong(item) {
  if (item?.kind !== "song") return null;

  const id = String(item.trackId ?? "");
  if (!isValidItunesId(id)) return null;
  if (!isHttpUrl(item.previewUrl)) return null;

  const title = typeof item.trackName === "string" ? item.trackName.trim() : "";
  const artist = typeof item.artistName === "string" ? item.artistName.trim() : "";
  const thumbnail = itunesArtworkUrl(item.artworkUrl100);

  if (!title || !artist || !thumbnail) return null;

  return {
    provider: SONG_PROVIDERS.ITUNES,
    id,
    title,
    artist,
    thumbnail,
  };
}

export async function searchItunesSongs(rawQuery) {
  const query = rawQuery.trim();
  if (!query) return [];

  const cache = readItunesSearchCache();
  const cacheKey = query.toLowerCase();
  if (Array.isArray(cache[cacheKey])) {
    return cache[cacheKey];
  }

  const url = itunesUrl(ITUNES_ENDPOINTS.search, {
    ...ITUNES_SEARCH_PARAMS,
    term: query,
  });

  const result = await requestItunesJson(url, beginItunesSearch);
  completeItunesSearch();

  const { ok, status, data } = result;

  if (!ok) {
    throw new SongSearchError(itunesErrorKind(status));
  }

  if (!data || !Array.isArray(data.results)) {
    throw new SongSearchError(SONG_ERROR.REQUEST);
  }

  const results = data.results.map(toSong).filter(Boolean);

  cache[cacheKey] = results;
  writeItunesSearchCache(cache);

  return results;
}
