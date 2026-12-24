// Public API for the song layer. App code imports from "@/lib/songs",
// never from the provider folders directly.
export { SONG_LIMITS, SONG_PROVIDERS } from "./config";
export { SONG_ERROR, SongSearchError } from "./errors";
export { isSongLink, parseSongLink } from "./parse";
export { pickPopularArtists } from "./popularArtists";
export { resolveSongLink } from "./resolve";
export { searchSongs } from "./search";
export {
  canPreviewSong,
  getSongDisplay,
  getSongKey,
  isValidSong,
  normalizeSong,
  resolveSongPreview,
} from "./song";
