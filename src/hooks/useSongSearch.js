import { useRef, useState } from "react";
import {
  SongSearchError,
  parseYouTubeId,
  resolveSongLink,
  searchSongs,
} from "@/lib/youtube";

const ERROR_COPY = {
  config: "Song search is unavailable. Paste a YouTube link instead.",
  quota: "Search limit reached. Paste a YouTube link instead.",
  session: "Search limit reached for this visit. Paste a link instead.",
  network: "Could not reach YouTube. Try again.",
  cooldown: "Wait a moment before searching again.",
  request: "Something went wrong. Try again.",
};

export default function useSongSearch({ activeIndex, setActiveIndex, onSelect }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle");
  const [errorKind, setErrorKind] = useState(null);
  const requestRef = useRef(0);

  const isLoading = status === "loading";
  const isLink = Boolean(parseYouTubeId(query));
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

    if (isLink) {
      const song = await resolveSongLink(trimmed);
      if (requestId !== requestRef.current) return;
      onSelect(song);
      return;
    }

    try {
      const found = await searchSongs(trimmed);
      if (requestId !== requestRef.current) return;
      setResults(found);
      setActiveIndex(0);
      setStatus(found.length > 0 ? "results" : "empty");
    } catch (error) {
      if (requestId !== requestRef.current) return;
      setErrorKind(error instanceof SongSearchError ? error.kind : "request");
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
