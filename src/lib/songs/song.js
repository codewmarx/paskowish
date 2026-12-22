import { SONG_PROVIDERS } from "./config";
import {
  getYouTubeDisplay,
  isValidVideoId,
  youtubeEmbedUrl,
  youtubeThumbnail,
} from "../youtube";
import { isValidItunesId, resolveItunesPreview } from "../itunes";
import { isValidSpotifyId } from "../spotify";

const PROVIDER_LABELS = {
  [SONG_PROVIDERS.YOUTUBE]: "YouTube",
  [SONG_PROVIDERS.SPOTIFY]: "Spotify",
  [SONG_PROVIDERS.ITUNES]: "iTunes",
};

const KNOWN_PROVIDERS = new Set(Object.values(SONG_PROVIDERS));

function resolveProvider(song) {
  if (!song || typeof song !== "object") return null;

  if (song.provider != null) {
    return KNOWN_PROVIDERS.has(song.provider) ? song.provider : null;
  }

  return typeof song.videoId === "string" ? SONG_PROVIDERS.YOUTUBE : null;
}

function resolveId(song, provider) {
  const raw =
    provider === SONG_PROVIDERS.YOUTUBE ? (song.id ?? song.videoId) : song.id;
  const id = typeof raw === "string" ? raw.trim() : "";

  if (provider === SONG_PROVIDERS.YOUTUBE) {
    return isValidVideoId(id) ? id : null;
  }
  if (provider === SONG_PROVIDERS.ITUNES) {
    return isValidItunesId(id) ? id : null;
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
  const isYouTube = provider === SONG_PROVIDERS.YOUTUBE;
  const label = PROVIDER_LABELS[provider];

  let thumbnail = normalizeThumbnail(value.thumbnail);
  if (!thumbnail && isYouTube) thumbnail = youtubeThumbnail(id);
  if (!thumbnail) return null;

  return {
    provider,
    id,
    title: title || (isYouTube ? "YouTube video" : `${label} track`),
    artist: artist || label,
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

// Whether the picker may offer an inline preview for this song. Spotify has
// no keyless preview stream, so it is never previewable.
export function canPreviewSong(song) {
  if (!song || typeof song !== "object") return false;
  const provider = resolveProvider(song);
  if (
    provider !== SONG_PROVIDERS.YOUTUBE &&
    provider !== SONG_PROVIDERS.ITUNES
  ) {
    return false;
  }
  return Boolean(resolveId(song, provider));
}

// Resolves a playable preview descriptor for the picker, or null. YouTube is
// synchronous; iTunes looks up a fresh 30-second clip (never stored).
export async function resolveSongPreview(song) {
  if (!song || typeof song !== "object") return null;
  const provider = resolveProvider(song);
  const id = provider ? resolveId(song, provider) : null;
  if (!id) return null;

  if (provider === SONG_PROVIDERS.YOUTUBE) {
    const src = youtubeEmbedUrl(id);
    return src ? { kind: "embed", src } : null;
  }
  if (provider === SONG_PROVIDERS.ITUNES) {
    return resolveItunesPreview(id);
  }
  return null;
}

// Best-effort display cleanup for YouTube metadata; Spotify and iTunes
// titles stay as-is. Raw stored song values remain untouched for tooltips
// and future embeds.
export function getSongDisplay(song) {
  const provider = resolveProvider(song);
  if (
    provider === SONG_PROVIDERS.SPOTIFY ||
    provider === SONG_PROVIDERS.ITUNES
  ) {
    const label = PROVIDER_LABELS[provider];
    const title =
      typeof song?.title === "string" && song.title.trim()
        ? song.title.trim()
        : `${label} track`;
    const rawArtist = song?.artist ?? song?.channel;
    const artist =
      typeof rawArtist === "string" && rawArtist.trim()
        ? rawArtist.trim()
        : label;

    return { title, artist };
  }

  return getYouTubeDisplay({
    title: typeof song?.title === "string" ? song.title : "",
    channel: song?.artist ?? song?.channel,
  });
}
