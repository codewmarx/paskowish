const QUERY_STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "by",
  "feat",
  "for",
  "from",
  "ft",
  "of",
  "the",
  "with",
]);

export function queryWords(value) {
  return (typeof value === "string" ? value : "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-z0-9]+/)
    .filter((word) => word && !QUERY_STOP_WORDS.has(word));
}
