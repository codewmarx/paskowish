import { SONG_PROVIDERS } from "./config";
import { parseItunesLink } from "../itunes";
import { parseYouTubeId } from "../youtube";
import { parseSpotifyLink } from "../spotify";

// Recognized link to resolve. Spotify and Apple Music links to non-track
// content return id: null so the picker shows the invalid-link error instead
// of searching.
export function parseSongLink(value) {
  const spotifyLink = parseSpotifyLink(value);
  if (spotifyLink) return spotifyLink;

  const itunesLink = parseItunesLink(value);
  if (itunesLink) return itunesLink;

  const videoId = parseYouTubeId(value);
  if (!videoId) return null;

  return { provider: SONG_PROVIDERS.YOUTUBE, id: videoId };
}

export function isSongLink(value) {
  return parseSongLink(value) !== null;
}
