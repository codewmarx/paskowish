export const SONG_ERROR = {
  CONFIG: "config",
  QUOTA: "quota",
  SESSION: "session",
  NETWORK: "network",
  COOLDOWN: "cooldown",
  INVALID_LINK: "invalidLink",
  REQUEST: "request",
};

export class SongSearchError extends Error {
  constructor(kind) {
    super(`Song request failed: ${kind}`);
    this.name = "SongSearchError";
    this.kind = kind;
  }
}
