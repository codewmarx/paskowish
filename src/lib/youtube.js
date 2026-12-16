const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY?.trim() ?? "";
const SEARCH_ENDPOINT = "https://www.googleapis.com/youtube/v3/search";
const VIDEO_ENDPOINT = "https://www.googleapis.com/youtube/v3/videos";
const SEARCH_COOLDOWN_MS = 2000;
const SESSION_SEARCH_LIMIT = 20;
const CACHE_KEY = "paskowish.songSearchCache";
const COUNT_KEY = "paskowish.songSearchCount";
const MAX_CACHE_ENTRIES = 10;
const REQUEST_TIMEOUT_MS = 10000;

const SEARCH_FIELDS = "items(id/videoId,snippet(title,channelTitle))";
const VIDEO_FIELDS = "items(id,snippet(title,channelTitle))";

const QUOTA_REASONS = ["quotaExceeded", "dailyLimitExceeded"];
const CONFIG_REASONS = [
  "keyInvalid",
  "ipRefererBlocked",
  "forbidden",
  "accessNotConfigured",
];

const HTML_ENTITIES = {
  "&amp;": "&",
  "&quot;": '"',
  "&#39;": "'",
  "&apos;": "'",
  "&lt;": "<",
  "&gt;": ">",
  "&nbsp;": " ",
};

let lastSearchAt = 0;

export class SongSearchError extends Error {
  constructor(kind) {
    super(`YouTube song search failed: ${kind}`);
    this.name = "SongSearchError";
    this.kind = kind;
  }
}

function decodeHtml(value) {
  if (!value.includes("&")) return value;

  return value.replace(
    /&(?:amp|quot|#39|apos|lt|gt|nbsp);/g,
    (entity) => HTML_ENTITIES[entity] ?? entity,
  );
}

function toSong(videoId, snippet) {
  return {
    videoId,
    title: decodeHtml(snippet?.title ?? "YouTube video"),
    channel: decodeHtml(snippet?.channelTitle ?? "YouTube"),
    thumbnail: `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`,
  };
}

function readSession(key, fallback) {
  try {
    return window.sessionStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

function writeSession(key, value) {
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    // Storage can be unavailable in private browsing. The guard fails open.
  }
}

function readCache() {
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? parsed
      : {};
  } catch {
    return {};
  }
}

function writeCache(cache) {
  const keys = Object.keys(cache);
  while (keys.length > MAX_CACHE_ENTRIES) {
    delete cache[keys.shift()];
  }
  writeSession(CACHE_KEY, JSON.stringify(cache));
}

function readSearchCount() {
  return Number(readSession(COUNT_KEY, "0")) || 0;
}

function searchErrorKind(status, responseBody) {
  const reason = responseBody?.error?.errors?.[0]?.reason ?? "";

  if (QUOTA_REASONS.includes(reason)) return "quota";
  if (CONFIG_REASONS.includes(reason)) return "config";
  if (status === 403 || status === 429) return "quota";
  if (status === 400) return "config";

  return "request";
}

export async function searchSongs(rawQuery) {
  const query = rawQuery.trim();
  if (!query) return [];

  if (!API_KEY) {
    throw new SongSearchError("config");
  }

  const cache = readCache();
  const cacheKey = query.toLowerCase();
  if (Array.isArray(cache[cacheKey])) {
    return cache[cacheKey];
  }

  const now = Date.now();
  if (now - lastSearchAt < SEARCH_COOLDOWN_MS) {
    throw new SongSearchError("cooldown");
  }

  if (readSearchCount() >= SESSION_SEARCH_LIMIT) {
    throw new SongSearchError("session");
  }

  lastSearchAt = now;
  writeSession(COUNT_KEY, String(readSearchCount() + 1));

  const url = new URL(SEARCH_ENDPOINT);
  url.search = new URLSearchParams({
    part: "snippet",
    type: "video",
    videoCategoryId: "10",
    videoEmbeddable: "true",
    maxResults: "5",
    safeSearch: "moderate",
    regionCode: "PH",
    q: query,
    fields: SEARCH_FIELDS,
    key: API_KEY,
  }).toString();

  let response;
  try {
    response = await fetch(url, {
      signal: AbortSignal.timeout?.(REQUEST_TIMEOUT_MS),
    });
  } catch {
    throw new SongSearchError("network");
  }

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new SongSearchError(searchErrorKind(response.status, body));
  }

  const data = await response.json().catch(() => null);
  if (!data) {
    throw new SongSearchError("request");
  }

  const results = (data.items ?? [])
    .map((item) => {
      const videoId = item.id?.videoId;
      return videoId ? toSong(videoId, item.snippet) : null;
    })
    .filter(Boolean);

  cache[cacheKey] = results;
  writeCache(cache);

  return results;
}

async function lookupVideo(videoId) {
  if (!API_KEY) return null;

  try {
    const url = new URL(VIDEO_ENDPOINT);
    url.search = new URLSearchParams({
      part: "snippet",
      id: videoId,
      fields: VIDEO_FIELDS,
      key: API_KEY,
    }).toString();

    const response = await fetch(url, {
      signal: AbortSignal.timeout?.(REQUEST_TIMEOUT_MS),
    });
    if (!response.ok) return null;

    const data = await response.json();
    const snippet = data.items?.[0]?.snippet;
    return snippet ? toSong(videoId, snippet) : null;
  } catch {
    return null;
  }
}

export function parseYouTubeId(value) {
  const match = value.trim().match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/|live\/))([A-Za-z0-9_-]{11})/i,
  );

  return match?.[1] ?? null;
}

export async function resolveSongLink(value) {
  const videoId = parseYouTubeId(value);
  if (!videoId) return null;

  return (await lookupVideo(videoId)) ?? toSong(videoId);
}
