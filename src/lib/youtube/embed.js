import { isValidVideoId } from "./parse";

const EMBED_BASE = "https://www.youtube-nocookie.com/embed";
const EMBED_PARAMS = {
  autoplay: "1",
  playsinline: "1",
  rel: "0",
};

export function youtubeEmbedUrl(videoId) {
  if (!isValidVideoId(videoId)) return null;

  const url = new URL(`${EMBED_BASE}/${videoId}`);
  for (const [key, value] of Object.entries(EMBED_PARAMS)) {
    url.searchParams.set(key, value);
  }
  return url.toString();
}
