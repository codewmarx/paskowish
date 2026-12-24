// Keyless iTunes Search API access (no API key, account, or login). Metadata
// goes through the same-origin proxy because Apple intermittently redirects
// browser/mobile User-Agent requests to musics://. Dev/preview use the Vite
// proxy; Vercel serves api/itunes/search.js and lookup.js. Apple's search
// endpoint omits explicit tracks, so search falls back to artist lookup.
export const ITUNES_ENDPOINTS = {
  search: "/api/itunes/search",
  lookup: "/api/itunes/lookup",
};

export const ITUNES_HOSTNAMES = [
  "music.apple.com",
  "itunes.apple.com",
  "amp.music.apple.com",
];

export const ITUNES_TRACK_ID_PATTERN = /^\d{1,12}$/;

const ITUNES_STOREFRONT = "ph";

export const ITUNES_SEARCH_PARAMS = {
  media: "music",
  entity: "song",
  country: ITUNES_STOREFRONT,
  limit: "15",
  explicit: "No",
};

export const ITUNES_LOOKUP_PARAMS = {
  entity: "song",
  country: ITUNES_STOREFRONT,
};

// Apple asks for ~20 calls/minute per client (search and lookup combined).
export const ITUNES_LIMITS = {
  cooldownMs: 2000,
  minuteLimit: 20,
  minuteWindowMs: 60000,
  timeoutMs: 10000,
  cacheSize: 20,
  previewCacheSize: 50,
};

export const ITUNES_STORAGE_KEYS = {
  cache: "paskowish.itunesSearchCache.v3",
};
