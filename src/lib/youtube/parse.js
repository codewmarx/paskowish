const VIDEO_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;
const VIDEO_URL_PATTERN =
  /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/|live\/))([A-Za-z0-9_-]{11})/i;

const HTML_ENTITIES = {
  "&amp;": "&",
  "&quot;": '"',
  "&#39;": "'",
  "&apos;": "'",
  "&lt;": "<",
  "&gt;": ">",
  "&nbsp;": " ",
};

export function parseYouTubeId(value) {
  if (typeof value !== "string") return null;

  const match = value.trim().match(VIDEO_URL_PATTERN);
  return match?.[1] ?? null;
}

export function isValidVideoId(value) {
  return typeof value === "string" && VIDEO_ID_PATTERN.test(value);
}

export function decodeHtml(value) {
  if (typeof value !== "string" || !value.includes("&")) return value;

  return value.replace(
    /&(?:amp|quot|#39|apos|lt|gt|nbsp);/g,
    (entity) => HTML_ENTITIES[entity] ?? entity,
  );
}
