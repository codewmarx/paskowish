import { ITUNES_LIMITS } from "./config";
import { isHttpUrl, isValidItunesId } from "./parse";
import { lookupItunesTrack } from "./resolve";

// Session-only playback descriptors; preview URLs are never persisted.
const previewCache = new Map();
const pendingPreviews = new Map();

function rememberPreview(trackId, descriptor) {
  if (previewCache.size >= ITUNES_LIMITS.previewCacheSize) {
    previewCache.delete(previewCache.keys().next().value);
  }
  previewCache.set(trackId, descriptor);
}

function toPreviewDescriptor(item) {
  // The store badge must link to the track, so both URLs are required.
  if (!item || !isHttpUrl(item.previewUrl) || !isHttpUrl(item.trackViewUrl)) {
    return null;
  }

  return {
    kind: "audio",
    src: item.previewUrl,
    attribution: {
      href: item.trackViewUrl,
      text: "Preview provided courtesy of iTunes",
    },
  };
}

// Fresh preview URLs come from lookup each session; Apple requires previews
// to be streamed, not downloaded or stored.
export async function resolveItunesPreview(trackId) {
  if (!isValidItunesId(trackId)) return null;
  if (previewCache.has(trackId)) return previewCache.get(trackId);
  if (pendingPreviews.has(trackId)) return pendingPreviews.get(trackId);

  const pending = lookupItunesTrack(trackId)
    .then((item) => {
      const descriptor = toPreviewDescriptor(item);
      rememberPreview(trackId, descriptor);
      return descriptor;
    })
    .finally(() => {
      pendingPreviews.delete(trackId);
    });

  pendingPreviews.set(trackId, pending);
  return pending;
}
