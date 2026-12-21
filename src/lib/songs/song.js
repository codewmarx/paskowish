import { SONG_PROVIDERS } from "./config";
import {
  getYouTubeDisplay,
  isValidVideoId,
  youtubeEmbedUrl,
  youtubeThumbnail,
} from "../youtube";
import { isValidSpotifyId } from "../spotify";

function resolveProvider(song) {
  if (!song || typeof song !== "object") return null;

  if (song.provider != null) {
    return song.provider === SONG_PROVIDERS.YOUTUBE ||
      song.provider === SONG_PROVIDERS.SPOTIFY
      ? song.provider
      : null;
  }

  return typeof song.videoId === "string" ? SONG_PROVIDERS.YOUTUBE : null;
}

function resolveId(song, provider) {
  const raw = provider === SONG_PROVIDERS.YOUTUBE
    ? (song.id ?? song.videoId)
    : song.id;
  const id = typeof raw === "string" ? raw.trim() : "";

  if (provider === SONG_PROVIDERS.YOUTUBE) {
    return isValidVideoId(id) ? id : null;
  }
  return isValidSpotifyId(id) ? id : null;
}

function normalizeThumbnail(value) {
  if (typeof value !== "string") return "";
  const raw = value.trim();
  if (!raw) return "";

  try {
    const url = new URL(raw);
    return url.protocol === "https:" || url.protocol === "http:" ? raw : "";
  } catch {
    return "";
  }
}

// The one canonical song shape:
// { provider, id, title, artist, thumbnail }.
// Also migrates the old draft shape { videoId, title, channel, thumbnail }.
export function normalizeSong(value) {
  if (!value || typeof value !== "object") return null;

  const provider = resolveProvider(value);
  if (!provider) return null;

  const id = resolveId(value, provider);
  if (!id) return null;

  const title = typeof value.title === "string" ? value.title.trim() : "";
  const rawArtist = value.artist ?? value.channel;
  const artist = typeof rawArtist === "string" ? rawArtist.trim() : "";
  const isSpotify = provider === SONG_PROVIDERS.SPOTIFY;

  let thumbnail = normalizeThumbnail(value.thumbnail);
  if (!thumbnail && !isSpotify) thumbnail = youtubeThumbnail(id);
  if (!thumbnail) return null;

  return {
    provider,
    id,
    title: title || (isSpotify ? "Spotify track" : "YouTube video"),
    artist: artist || (isSpotify ? "Spotify" : "YouTube"),
    thumbnail,
  };
}

export function isValidSong(song) {
  if (!song || typeof song !== "object") return false;
  const provider = resolveProvider(song);
  return Boolean(provider && resolveId(song, provider));
}

export function getSongKey(song) {
  if (!song || typeof song !== "object") return "";
  const provider = resolveProvider(song);
  const id = provider ? resolveId(song, provider) : null;
  return id ? `${provider}:${id}` : "";
}

// Only YouTube songs can be previewed inline in the picker. Spotify has no
// keyless preview stream, so it returns null.
export function getSongPreviewUrl(song) {
  if (!song || typeof song !== "object") return null;
  const provider = resolveProvider(song);
  if (provider !== SONG_PROVIDERS.YOUTUBE) return null;
  const id = resolveId(song, provider);
  return id ? youtubeEmbedUrl(id) : null;
}

// Best-effort display cleanup for YouTube metadata; Spotify titles stay as-is.
// Raw stored song values remain untouched for tooltips and future embeds.
export function getSongDisplay(song) {
  if (resolveProvider(song) === SONG_PROVIDERS.SPOTIFY) {
    const title =
      typeof song?.title === "string" && song.title.trim()
        ? song.title.trim()
        : "Spotify track";
    const rawArtist = song?.artist ?? song?.channel;
    const artist =
      typeof rawArtist === "string" && rawArtist.trim()
        ? rawArtist.trim()
        : "Spotify";

    return { title, artist };
  }

  return getYouTubeDisplay({
    title: typeof song?.title === "string" ? song.title : "",
    channel: song?.artist ?? song?.channel,
  });
}
