const THUMBNAIL_BASE = "https://i.ytimg.com/vi";
const DEFAULT_THUMBNAIL = "mqdefault";

export function youtubeThumbnail(videoId, size = DEFAULT_THUMBNAIL) {
  return `${THUMBNAIL_BASE}/${videoId}/${size}.jpg`;
}
