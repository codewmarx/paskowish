import { useRef, useState } from "react";
import {
  SONG_ERROR,
  SONG_PROVIDERS,
  SongSearchError,
  isSongLink,
  resolveSongLink,
  searchSongs,
} from "@/lib/songs";

const ERROR_COPY = {
  [SONG_ERROR.CONFIG]:
    "Search is unavailable. Paste a YouTube, Spotify, or Apple Music link.",
  [SONG_ERROR.QUOTA]:
    "Search limit reached. Paste a YouTube, Spotify, or Apple Music link.",
  [SONG_ERROR.SESSION]:
    "Search limit reached for this visit. Paste a link instead.",
  [SONG_ERROR.NETWORK]: "Could not reach the music service. Try again.",
  [SONG_ERROR.COOLDOWN]: "Wait a moment before searching again.",
  [SONG_ERROR.INVALID_LINK]:
    "Use a YouTube, Spotify, or Apple Music track link.",
  [SONG_ERROR.REQUEST]: "Something went wrong. Try again.",
};

function availabilityNotice(unavailable, hasResults) {
  if (!unavailable.includes(SONG_PROVIDERS.ITUNES)) return "";
  return hasResults
    ? "Apple Music results are unavailable right now. Showing YouTube results."
    : "Apple Music results are unavailable right now.";
}

export default function useSongSearch({ activeIndex, setActiveIndex, onSelect }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle");
  const [errorKind, setErrorKind] = useState(null);
  const [unavailable, setUnavailable] = useState([]);
  const requestRef = useRef(0);

  const isLoading = status === "loading";
  const isLink = isSongLink(query);
  const activeSong = status === "results" ? results[activeIndex] : null;
  const providerNotice =
    status === "results" || status === "empty"
      ? availabilityNotice(unavailable, status === "results")
      : "";
  const statusText =
    status === "loading"
      ? isLink
        ? "Opening link..."
        : "Searching..."
      : status === "results"
        ? `${results.length} ${results.length === 1 ? "song" : "songs"} found${providerNotice ? `. ${providerNotice}` : ""}`
        : status === "empty"
          ? `No songs found.${providerNotice ? ` ${providerNotice}` : ""}`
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
    setUnavailable([]);
    setActiveIndex(0);
  }

  async function handleSubmit() {
    const trimmed = query.trim();
    if (!trimmed || isLoading) return;

    const requestId = requestRef.current + 1;
    requestRef.current = requestId;
    setStatus("loading");
    setErrorKind(null);
    setUnavailable([]);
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

      const { songs, unavailable: failed } = await searchSongs(trimmed);
      if (requestId !== requestRef.current) return;
      setResults(songs);
      setUnavailable(failed);
      setActiveIndex(0);
      setStatus(songs.length > 0 ? "results" : "empty");
    } catch (error) {
      if (requestId !== requestRef.current) return;
      setUnavailable([]);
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
    setUnavailable([]);
    setStatus("idle");
    setErrorKind(null);
    setActiveIndex(0);
  }

  function clearQuery() {
    requestRef.current += 1;
    setQuery("");
    setResults([]);
    setUnavailable([]);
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
    providerNotice,
    statusText,
    handleSubmit,
    handleQueryChange,
    clearQuery,
    reset,
    invalidate,
  };
}
