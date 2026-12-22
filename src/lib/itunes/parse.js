import { SONG_PROVIDERS } from "../songs/config";
import { ITUNES_HOSTNAMES, ITUNES_TRACK_ID_PATTERN } from "./config";

export function isValidItunesId(value) {
  return typeof value === "string" && ITUNES_TRACK_ID_PATTERN.test(value);
}

export function isHttpUrl(value) {
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

// Apple art URLs carry the requested size in the last segment; request 600px.
export function itunesArtworkUrl(value) {
  if (!isHttpUrl(value)) return "";
  return value
    .trim()
    .replace(/\/(\d+)x(\d+)([a-z]*)\.(jpe?g|png)$/i, "/600x600$3.$4");
}

function toItunesLink(id) {
  return { provider: SONG_PROVIDERS.ITUNES, id };
}

// Any Apple Music/iTunes URL counts as a link so albums/artists are rejected
// instead of text-searched. Tracks carry the ID in ?i= or a /song/ path; an
// album URL without ?i= is a collection, not a track.
export function parseItunesLink(value) {
  if (typeof value !== "string") return null;

  const raw = value.trim();
  if (!raw) return null;

  let url;
  try {
    url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    return null;
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  if (!ITUNES_HOSTNAMES.includes(url.hostname.toLowerCase())) return null;

  const trackParam = url.searchParams.get("i");
  if (trackParam) {
    return toItunesLink(isValidItunesId(trackParam) ? trackParam : null);
  }

  const match = url.pathname.match(/\/song\/[^/]+\/(\d+)\/?$/i);
  return toItunesLink(match?.[1] ?? null);
}
