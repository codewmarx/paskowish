// YouTube Data API v3 access. The key is public in the browser bundle, so
// restrict it by HTTP referrer (localhost + production domain) and to the
// YouTube Data API v3 only.
export const YOUTUBE_API_KEY =
  import.meta.env.VITE_YOUTUBE_API_KEY?.trim() ?? "";

export const YOUTUBE_ENDPOINTS = {
  search: "https://www.googleapis.com/youtube/v3/search",
  videos: "https://www.googleapis.com/youtube/v3/videos",
  oembed: "https://www.youtube.com/oembed",
};

export const YOUTUBE_SEARCH_PARAMS = {
  part: "snippet",
  type: "video",
  videoCategoryId: "10",
  videoEmbeddable: "true",
  maxResults: "15",
  safeSearch: "moderate",
  regionCode: "PH",
};

export const YOUTUBE_LIMITS = {
  cooldownMs: 2000,
  sessionLimit: 20,
  timeoutMs: 10000,
  cacheSize: 20,
  quotaBlockMs: 60 * 60 * 1000,
};

export const YOUTUBE_STORAGE_KEYS = {
  cache: "paskowish.songSearchCache.v2",
  count: "paskowish.songSearchCount",
};
