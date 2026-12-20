import { SONG_PROVIDERS } from "../songs/config";
import {
  SPOTIFY_HOST,
  SPOTIFY_TRACK_ID_PATTERN,
  SPOTIFY_TRACK_PATH_PATTERN,
  SPOTIFY_TRACK_URI_PATTERN,
} from "./config";

export function isValidSpotifyId(value) {
  return typeof value === "string" && SPOTIFY_TRACK_ID_PATTERN.test(value);
}

function toSpotifyLink(id) {
  return { provider: SONG_PROVIDERS.SPOTIFY, id };
}

// Any Spotify URL or URI counts as a link, including albums, playlists, and
// episodes, so the picker rejects them as invalid instead of text-searching.
export function parseSpotifyLink(value) {
  if (typeof value !== "string") return null;

  const raw = value.trim();
  if (!raw) return null;

  if (/^spotify:/i.test(raw)) {
    const match = raw.match(SPOTIFY_TRACK_URI_PATTERN);
    return toSpotifyLink(match?.[1] ?? null);
  }

  let url;
  try {
    url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    return null;
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  if (url.hostname.toLowerCase() !== SPOTIFY_HOST) return null;

  const match = url.pathname.match(SPOTIFY_TRACK_PATH_PATTERN);
  return toSpotifyLink(match?.[1] ?? null);
}
