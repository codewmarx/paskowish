export const SPOTIFY_ENDPOINTS = {
  oembed: "https://open.spotify.com/oembed",
};

export const SPOTIFY_HOST = "open.spotify.com";
export const SPOTIFY_TIMEOUT_MS = 10000;

export const SPOTIFY_TRACK_ID_PATTERN = /^[A-Za-z0-9]{22}$/;
export const SPOTIFY_TRACK_URI_PATTERN = /^spotify:track:([A-Za-z0-9]{22})$/i;
export const SPOTIFY_TRACK_PATH_PATTERN =
  /^\/(?:intl-[a-z]{2}(?:-[a-z]{2})?\/)?(?:embed\/)?track\/([A-Za-z0-9]{22})\/?$/;
