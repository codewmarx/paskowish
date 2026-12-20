const NAMED_ENTITIES = {
  amp: "&",
  apos: "'",
  gt: ">",
  lt: "<",
  nbsp: " ",
  quot: '"',
};

const NOISE_WORDS = new Set([
  "audio",
  "clean",
  "explicit",
  "full",
  "hd",
  "hq",
  "lyric",
  "lyrics",
  "music",
  "mv",
  "official",
  "original",
  "remaster",
  "remastered",
  "remastering",
  "version",
  "video",
  "visualizer",
  "1080p",
  "2160p",
  "4k",
  "720p",
  "8k",
]);

const BRACKET_GROUP = /\s*[([]([^()[\]]*)[)\]]/g;
const TRAILING_NOISE_SEGMENT =
  /\s+[-–—]\s+([^-–—|•]+)$|\s*[|•]\s*([^|•]+)$/;
const LEADING_ARTIST =
  /^(.+?)(?:\s+[-–—]\s+|\s*[|:]\s*)(.+)$/;
const TRAILING_ARTIST = /^(.+)(?:\s+[-–—]\s+|\s*[|]\s*)(.+)$/;

function decodeEntities(value) {
  return value
    .replace(/&#(\d+);/g, (match, code) => {
      const point = Number(code);
      return Number.isSafeInteger(point) && point > 0 && point <= 0x10ffff
        ? String.fromCodePoint(point)
        : match;
    })
    .replace(/&#x([0-9a-f]+);/gi, (match, code) => {
      const point = parseInt(code, 16);
      return Number.isSafeInteger(point) && point > 0 && point <= 0x10ffff
        ? String.fromCodePoint(point)
        : match;
    })
    .replace(/&(amp|apos|gt|lt|nbsp|quot);/gi, (_, name) => {
      return NAMED_ENTITIES[name.toLowerCase()];
    });
}

function tidy(text) {
  return text
    .replace(/\s+/g, " ")
    .replace(/^[\s\-–—|•/:,;]+|[\s\-–—|•/:,;]+$/g, "")
    .trim();
}

function nameKey(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "");
}

function isNoiseSegment(segment) {
  const tokens = segment
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);

  if (tokens.length === 0) return false;

  let hasNoiseWord = false;
  for (const token of tokens) {
    if (NOISE_WORDS.has(token)) {
      hasNoiseWord = true;
    } else if (!/^\d+$/.test(token)) {
      return false;
    }
  }
  return hasNoiseWord;
}

function stripNoiseBrackets(text) {
  let result = text;
  let previous;
  do {
    previous = result;
    result = result.replace(BRACKET_GROUP, (match, inner) => {
      return isNoiseSegment(inner) ? " " : match;
    });
  } while (result !== previous);
  return result;
}

function stripTrailingNoise(text) {
  let result = text;
  for (;;) {
    const match = result.match(TRAILING_NOISE_SEGMENT);
    if (!match) return result;
    const segment = match[1] ?? match[2] ?? "";
    if (!isNoiseSegment(segment)) return result;
    result = result.slice(0, match.index).trim();
  }
}

function cleanArtist(rawChannel) {
  const base = tidy(decodeEntities(rawChannel.trim()));
  if (!base) return "";
  const artist = base
    .replace(/\s+[-–—]\s+Topic$/i, "")
    .replace(/^(.+?)\s*VEVO$/i, "$1")
    .trim();
  return artist || base;
}

function stripArtistDuplicates(text, channelKeys) {
  let result = text;
  const leading = result.match(LEADING_ARTIST);
  if (leading && channelKeys.has(nameKey(leading[1]))) {
    result = leading[2].trim();
  }

  const trailing = result.match(TRAILING_ARTIST);
  if (trailing && channelKeys.has(nameKey(trailing[2]))) {
    result = trailing[1].trim();
  }
  return result;
}

// Best-effort display cleanup for creator-written YouTube metadata. Keeps the
// stored song untouched so search stays distinguishable and the raw title
// remains available for tooltips and future embeds.
export function getYouTubeDisplay(song) {
  const rawTitle =
    typeof song?.title === "string" ? decodeEntities(song.title).trim() : "";
  const rawChannel =
    typeof song?.channel === "string"
      ? decodeEntities(song.channel).trim()
      : "";
  const artist = cleanArtist(rawChannel) || "YouTube";
  const channelKeys = new Set(
    [nameKey(rawChannel), nameKey(artist)].filter(Boolean),
  );

  let title = stripNoiseBrackets(rawTitle);
  title = stripTrailingNoise(title);
  title = stripArtistDuplicates(title, channelKeys);
  title = tidy(stripNoiseBrackets(title));

  return {
    title: title || tidy(rawTitle) || "YouTube video",
    artist,
  };
}
