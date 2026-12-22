import { resolveItunesTrack } from "../itunes";
import { resolveSpotifyTrack } from "../spotify";
import { resolveYouTubeSong } from "../youtube";
import { parseSongLink } from "./parse";
import { normalizeSong } from "./song";
import { SONG_PROVIDERS } from "./config";

// Resolves a pasted YouTube, Spotify, or Apple Music link to the canonical
// song shape. Returns null for unsupported or unavailable links.
export async function resolveSongLink(value) {
  const link = parseSongLink(value);
  if (!link?.id) return null;

  const song =
    link.provider === SONG_PROVIDERS.SPOTIFY
      ? await resolveSpotifyTrack(link.id)
      : link.provider === SONG_PROVIDERS.ITUNES
        ? await resolveItunesTrack(link.id)
        : await resolveYouTubeSong(link.id);

  return normalizeSong(song);
}
