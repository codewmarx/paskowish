import { SONG_PROVIDERS } from "../songs/config";
import { SONG_ERROR, SongSearchError } from "../songs/errors";
import { queryWords } from "../songs/query";
import {
  ITUNES_ENDPOINTS,
  ITUNES_LOOKUP_PARAMS,
  ITUNES_SEARCH_PARAMS,
} from "./config";
import { isHttpUrl, isValidItunesId, itunesArtworkUrl } from "./parse";
import {
  itunesErrorKind,
  itunesUrl,
  requestItunesJson,
} from "./request";
import { beginItunesSearch } from "./searchGuard";
import { readItunesSearchCache, writeItunesSearchCache } from "./storage";

const SEARCH_RESULT_LIMIT = Number(ITUNES_SEARCH_PARAMS.limit);

function coversQuery(tokens, title, artist) {
  if (tokens.length === 0) return false;
  const words = new Set([...queryWords(title), ...queryWords(artist)]);
  return tokens.every((token) => words.has(token));
}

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

function collectResults(rawItems) {
  const songs = [];
  const artists = [];
  const seenArtists = new Set();

  rawItems.forEach((item, index) => {
    const song = toSong(item);
    if (song) songs.push(song);

    const id = String(item.artistId ?? "");
    if (!isValidItunesId(id) || seenArtists.has(id)) return;

    const words = queryWords(item.artistName);
    if (words.length === 0) return;

    seenArtists.add(id);
    artists.push({ id, words: new Set(words), rank: index });
  });

  return { songs, artists };
}

// Apple's Search API omits explicit tracks even when explicit=Yes is sent.
// When the requested title is missing, look up the matching artist's catalog
// instead; artist lookup includes explicit tracks.
function pickArtist(tokens, artists) {
  const tokenSet = new Set(tokens);
  const candidates = artists
    .filter((artist) => {
      const artistWords = [...artist.words];
      const isSubset = artistWords.every((word) => tokenSet.has(word));
      const hasTitleWord = tokens.some((token) => !artist.words.has(token));
      const isNameOrNearTop = artistWords.length >= 2 || artist.rank < 3;
      return isSubset && hasTitleWord && isNameOrNearTop;
    })
    .sort((a, b) => b.words.size - a.words.size || a.rank - b.rank);

  return candidates[0] ?? null;
}

async function lookupArtistSongs(artistId, tokens) {
  const url = itunesUrl(ITUNES_ENDPOINTS.lookup, {
    ...ITUNES_LOOKUP_PARAMS,
    id: artistId,
  });
  const result = await requestItunesJson(url);

  if (!result.ok) return [];

  const items = Array.isArray(result.data?.results) ? result.data.results : [];
  return items
    .map(toSong)
    .filter((song) => song && coversQuery(tokens, song.title, song.artist));
}

async function findMissingArtistSongs(query, artists, songs) {
  const tokens = queryWords(query);
  if (tokens.length === 0) return [];
  if (songs.some((song) => coversQuery(tokens, song.title, song.artist))) {
    return [];
  }

  const artist = pickArtist(tokens, artists);
  if (!artist) return [];

  try {
    return await lookupArtistSongs(artist.id, tokens);
  } catch {
    // The fallback is best-effort; keep the normal search results.
    return [];
  }
}

function mergeSongs(first, second) {
  const seen = new Set();
  const merged = [];

  for (const song of [...first, ...second]) {
    if (seen.has(song.id)) continue;
    seen.add(song.id);
    merged.push(song);
    if (merged.length >= SEARCH_RESULT_LIMIT) break;
  }

  return merged;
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

  const { ok, status, data } = result;

  if (!ok) {
    throw new SongSearchError(itunesErrorKind(status));
  }

  if (!data || !Array.isArray(data.results)) {
    throw new SongSearchError(SONG_ERROR.REQUEST);
  }

  const rawItems = data.results;
  const { songs, artists } = collectResults(rawItems);
  const missing = await findMissingArtistSongs(query, artists, songs);
  const results = mergeSongs(missing, songs);

  cache[cacheKey] = results;
  writeItunesSearchCache(cache);

  return results;
}
