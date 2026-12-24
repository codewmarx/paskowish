import { useCallback, useEffect, useMemo, useState } from "react";
import { filterWishesByRecipient, listWishes } from "@/lib/wishes";

export default function useWallWishes() {
  const [wishes, setWishes] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [refreshToken, setRefreshToken] = useState(0);

  useEffect(() => {
    let active = true;

    listWishes()
      .then((nextWishes) => {
        if (!active) return;
        setWishes(nextWishes);
        setStatus("ready");
      })
      .catch((loadError) => {
        if (!active) return;
        setWishes([]);
        setError(loadError?.message || "Could not load wishes. Try again.");
        setStatus("error");
      });

    return () => {
      active = false;
    };
  }, [refreshToken]);

  const retry = useCallback(() => {
    setStatus("loading");
    setError("");
    setRefreshToken((value) => value + 1);
  }, []);

  const filteredWishes = useMemo(
    () => filterWishesByRecipient(wishes, query),
    [wishes, query],
  );

  return {
    wishes: filteredWishes,
    totalCount: wishes.length,
    query,
    setQuery,
    status,
    error,
    retry,
  };
}
