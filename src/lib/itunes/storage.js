import { ITUNES_LIMITS, ITUNES_STORAGE_KEYS } from "./config";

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

// Stores metadata only (titles/artists/IDs), never preview audio URLs.
export function readItunesSearchCache() {
  try {
    const raw = window.sessionStorage.getItem(ITUNES_STORAGE_KEYS.cache);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? parsed
      : {};
  } catch {
    return {};
  }
}

export function writeItunesSearchCache(cache) {
  const entries = Object.entries(cache).slice(-ITUNES_LIMITS.cacheSize);
  writeSession(
    ITUNES_STORAGE_KEYS.cache,
    JSON.stringify(Object.fromEntries(entries)),
  );
}

export function readItunesSearchCount() {
  return Number(readSession(ITUNES_STORAGE_KEYS.count, "0")) || 0;
}

export function incrementItunesSearchCount() {
  const next = readItunesSearchCount() + 1;
  writeSession(ITUNES_STORAGE_KEYS.count, String(next));
}
