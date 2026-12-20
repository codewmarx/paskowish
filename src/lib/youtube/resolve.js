import { SONG_PROVIDERS } from "../songs/config";
import { requestJson } from "../songs/request";
import { YOUTUBE_API_KEY, YOUTUBE_ENDPOINTS, YOUTUBE_LIMITS } from "./config";
import { decodeHtml, isValidVideoId } from "./parse";
import { youtubeThumbnail } from "./thumbnail";

const VIDEO_FIELDS = "items(id,snippet(title,channelTitle))";
const UNAVAILABLE_STATUSES = [400, 401, 404];

function toSong(videoId, { title = "", artist = "", thumbnail } = {}) {
  return {
    provider: SONG_PROVIDERS.YOUTUBE,
    id: videoId,
    title,
    artist,
    thumbnail: thumbnail || youtubeThumbnail(videoId),
  };
}

async function lookupOembed(videoId) {
  const url = new URL(YOUTUBE_ENDPOINTS.oembed);
  url.search = new URLSearchParams({
    url: `https://www.youtube.com/watch?v=${videoId}`,
    format: "json",
  }).toString();

  let result;
  try {
    result = await requestJson(url, YOUTUBE_LIMITS.timeoutMs);
  } catch {
    return { status: "unreachable" };
  }

  if (!result.ok) {
    return UNAVAILABLE_STATUSES.includes(result.status)
      ? { status: "unavailable" }
      : { status: "unreachable" };
  }

  if (!result.data?.title) return { status: "unreachable" };

  return {
    status: "ok",
    song: toSong(videoId, {
      title: decodeHtml(result.data.title),
      artist: decodeHtml(result.data.author_name),
      thumbnail: result.data.thumbnail_url,
    }),
  };
}

async function lookupDataApi(videoId) {
  if (!YOUTUBE_API_KEY) return null;

  const url = new URL(YOUTUBE_ENDPOINTS.videos);
  url.search = new URLSearchParams({
    part: "snippet",
    id: videoId,
    fields: VIDEO_FIELDS,
    key: YOUTUBE_API_KEY,
  }).toString();

  try {
    const { ok, data } = await requestJson(url, YOUTUBE_LIMITS.timeoutMs);
    const snippet = ok ? data?.items?.[0]?.snippet : null;
    if (!snippet) return null;

    return toSong(videoId, {
      title: decodeHtml(snippet.title),
      artist: decodeHtml(snippet.channelTitle),
    });
  } catch {
    return null;
  }
}

// Resolves a YouTube video ID to a song. oEmbed needs no key and no quota,
// so it is the primary source; videos.list (if a key exists) and a minimal
// fallback cover oEmbed outages. Returns null for unavailable videos.
export async function resolveYouTubeSong(videoId) {
  if (!isValidVideoId(videoId)) return null;

  const oembed = await lookupOembed(videoId);
  if (oembed.status === "unavailable") return null;
  if (oembed.status === "ok") return oembed.song;

  return (
    (await lookupDataApi(videoId)) ??
    toSong(videoId, { artist: "YouTube" })
  );
}
