import { useRef, useState } from "react";
import {
  SONG_ERROR,
  SongSearchError,
  isSongLink,
  resolveSongLink,
  searchSongs,
} from "@/lib/songs";

const ERROR_COPY = {
  [SONG_ERROR.CONFIG]:
    "Search is unavailable. Paste a YouTube or Spotify track link.",
  [SONG_ERROR.QUOTA]:
    "Search limit reached. Paste a YouTube or Spotify track link.",
  [SONG_ERROR.SESSION]:
    "Search limit reached for this visit. Paste a link instead.",
  [SONG_ERROR.NETWORK]: "Could not reach the music service. Try again.",
  [SONG_ERROR.COOLDOWN]: "Wait a moment before searching again.",
  [SONG_ERROR.INVALID_LINK]: "Use a YouTube video or Spotify track link.",
  [SONG_ERROR.REQUEST]: "Something went wrong. Try again.",
};

export default function useSongSearch({ activeIndex, setActiveIndex, onSelect }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle");
  const [errorKind, setErrorKind] = useState(null);
  const requestRef = useRef(0);

  const isLoading = status === "loading";
  const isLink = isSongLink(query);
  const activeSong = status === "results" ? results[activeIndex] : null;
  const statusText =
    status === "loading"
      ? isLink
        ? "Opening link..."
        : "Searching..."
      : status === "results"
        ? `${results.length} ${results.length === 1 ? "song" : "songs"} found`
        : status === "empty"
          ? "No songs found."
          : "";

  function invalidate() {
    requestRef.current += 1;
  }

  function reset() {
    requestRef.current += 1;
    setQuery("");
    setResults([]);
    setStatus("idle");
    setErrorKind(null);
    setActiveIndex(0);
  }

  async function handleSubmit() {
    const trimmed = query.trim();
    if (!trimmed || isLoading) return;

    const requestId = requestRef.current + 1;
    requestRef.current = requestId;
    setStatus("loading");
    setErrorKind(null);
    setResults([]);

    try {
      if (isLink) {
        const song = await resolveSongLink(trimmed);
        if (requestId !== requestRef.current) return;
        if (!song) {
          setErrorKind(SONG_ERROR.INVALID_LINK);
          setStatus("error");
          return;
        }
        onSelect(song);
        return;
      }

      const found = await searchSongs(trimmed);
      if (requestId !== requestRef.current) return;
      setResults(found);
      setActiveIndex(0);
      setStatus(found.length > 0 ? "results" : "empty");
    } catch (error) {
      if (requestId !== requestRef.current) return;
      setErrorKind(
        error instanceof SongSearchError ? error.kind : SONG_ERROR.REQUEST,
      );
      setStatus("error");
    }
  }

  function handleQueryChange(event) {
    setQuery(event.target.value);
    requestRef.current += 1;
    setResults([]);
    setStatus("idle");
    setErrorKind(null);
    setActiveIndex(0);
  }

  return {
    query,
    results,
    status,
    errorKind,
    errorCopy: ERROR_COPY,
    isLoading,
    isLink,
    activeSong,
    statusText,
    handleSubmit,
    handleQueryChange,
    reset,
    invalidate,
  };
}
