import { SONG_ERROR, SongSearchError } from "../songs/errors";
import { requestJson } from "../songs/request";
import { SONG_PROVIDERS } from "../songs/config";
import { SPOTIFY_ENDPOINTS, SPOTIFY_TIMEOUT_MS } from "./config";
import { isValidSpotifyId } from "./parse";

const INVALID_STATUSES = [400, 404];

function isHttpUrl(value) {
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

// Keyless, no-login Spotify oEmbed lookup for a pasted track. oEmbed gives
// the title and cover art only; the display subtitle is "Spotify".
export async function resolveSpotifyTrack(trackId) {
  if (!isValidSpotifyId(trackId)) return null;

  const url = new URL(SPOTIFY_ENDPOINTS.oembed);
  url.search = new URLSearchParams({
    url: `https://open.spotify.com/track/${trackId}`,
  }).toString();

  const result = await requestJson(url, SPOTIFY_TIMEOUT_MS);

  if (!result.ok) {
    if (INVALID_STATUSES.includes(result.status)) return null;
    throw new SongSearchError(
      result.status >= 500 ? SONG_ERROR.NETWORK : SONG_ERROR.REQUEST,
    );
  }

  const title =
    typeof result.data?.title === "string" ? result.data.title.trim() : "";
  const thumbnail =
    typeof result.data?.thumbnail_url === "string"
      ? result.data.thumbnail_url.trim()
      : "";

  if (!title || !isHttpUrl(thumbnail)) return null;

  return {
    provider: SONG_PROVIDERS.SPOTIFY,
    id: trackId,
    title,
    artist: "Spotify",
    thumbnail,
  };
}
