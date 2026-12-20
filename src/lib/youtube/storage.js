import { YOUTUBE_LIMITS, YOUTUBE_STORAGE_KEYS } from "./config";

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

export function readSearchCache() {
  try {
    const raw = window.sessionStorage.getItem(YOUTUBE_STORAGE_KEYS.cache);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? parsed
      : {};
  } catch {
    return {};
  }
}

export function writeSearchCache(cache) {
  const entries = Object.entries(cache).slice(-YOUTUBE_LIMITS.cacheSize);
  writeSession(
    YOUTUBE_STORAGE_KEYS.cache,
    JSON.stringify(Object.fromEntries(entries)),
  );
}

export function readSearchCount() {
  return Number(readSession(YOUTUBE_STORAGE_KEYS.count, "0")) || 0;
}

export function incrementSearchCount() {
  const next = readSearchCount() + 1;
  writeSession(YOUTUBE_STORAGE_KEYS.count, String(next));
  return next;
}
