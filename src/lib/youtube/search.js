import { SONG_PROVIDERS } from "../songs/config";
import { SONG_ERROR, SongSearchError } from "../songs/errors";
import { requestJson } from "../songs/request";
import {
  YOUTUBE_API_KEY,
  YOUTUBE_ENDPOINTS,
  YOUTUBE_LIMITS,
  YOUTUBE_SEARCH_PARAMS,
} from "./config";
import { decodeHtml } from "./parse";
import { beginSearch, completeSearch } from "./searchGuard";
import { readSearchCache, writeSearchCache } from "./storage";
import { youtubeThumbnail } from "./thumbnail";

const SEARCH_FIELDS = "items(id/videoId,snippet(title,channelTitle))";

let quotaBlockedUntil = 0;

const QUOTA_REASONS = ["quotaExceeded", "dailyLimitExceeded"];
const CONFIG_REASONS = [
  "keyInvalid",
  "ipRefererBlocked",
  "forbidden",
  "accessNotConfigured",
];

function searchErrorKind(status, body) {
  const reason = body?.error?.errors?.[0]?.reason ?? "";

  if (QUOTA_REASONS.includes(reason)) return SONG_ERROR.QUOTA;
  if (CONFIG_REASONS.includes(reason)) return SONG_ERROR.CONFIG;
  if (status === 403 || status === 429) return SONG_ERROR.QUOTA;
  if (status === 400) return SONG_ERROR.CONFIG;

  return SONG_ERROR.REQUEST;
}

function toSong(item) {
  const videoId = item.id?.videoId;
  if (!videoId) return null;

  return {
    provider: SONG_PROVIDERS.YOUTUBE,
    id: videoId,
    title: decodeHtml(item.snippet?.title),
    artist: decodeHtml(item.snippet?.channelTitle),
    thumbnail: youtubeThumbnail(videoId),
  };
}

export async function searchYouTubeSongs(rawQuery) {
  const query = rawQuery.trim();
  if (!query) return [];

  if (!YOUTUBE_API_KEY) {
    throw new SongSearchError(SONG_ERROR.CONFIG);
  }

  const cache = readSearchCache();
  const cacheKey = query.toLowerCase();
  if (Array.isArray(cache[cacheKey])) {
    return cache[cacheKey];
  }

  if (Date.now() < quotaBlockedUntil) {
    throw new SongSearchError(SONG_ERROR.QUOTA);
  }

  beginSearch();

  const url = new URL(YOUTUBE_ENDPOINTS.search);
  url.search = new URLSearchParams({
    ...YOUTUBE_SEARCH_PARAMS,
    q: query,
    fields: SEARCH_FIELDS,
    key: YOUTUBE_API_KEY,
  }).toString();

  const { ok, status, data } = await requestJson(url, YOUTUBE_LIMITS.timeoutMs);
  completeSearch();

  if (!ok) {
    const kind = searchErrorKind(status, data);
    if (kind === SONG_ERROR.QUOTA) {
      quotaBlockedUntil = Date.now() + YOUTUBE_LIMITS.quotaBlockMs;
    }
    throw new SongSearchError(kind);
  }

  if (!data) {
    throw new SongSearchError(SONG_ERROR.REQUEST);
  }

  const results = (data.items ?? []).map(toSong).filter(Boolean);

  cache[cacheKey] = results;
  writeSearchCache(cache);

  return results;
}
