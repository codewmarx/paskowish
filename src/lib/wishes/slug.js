const SLUG_ALPHABET =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

export const SLUG_LENGTH = 10;

function randomIndex(max) {
  if (globalThis.crypto?.getRandomValues) {
    const values = new Uint32Array(1);
    globalThis.crypto.getRandomValues(values);
    return values[0] % max;
  }
  return Math.floor(Math.random() * max);
}

export function generateSlug(length = SLUG_LENGTH) {
  let slug = "";
  for (let index = 0; index < length; index += 1) {
    slug += SLUG_ALPHABET[randomIndex(SLUG_ALPHABET.length)];
  }
  return slug;
}
