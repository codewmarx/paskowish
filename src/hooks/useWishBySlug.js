import { useCallback, useEffect, useState } from "react";
import { getWishBySlug } from "@/lib/wishes";

const INITIAL_STATE = { slug: null, wish: null, status: "loading", error: "" };

export default function useWishBySlug(slug) {
  const [state, setState] = useState(INITIAL_STATE);
  const [refreshToken, setRefreshToken] = useState(0);

  useEffect(() => {
    if (!slug) return undefined;

    let active = true;

    getWishBySlug(slug)
      .then((wish) => {
        if (!active) return;
        setState({ slug, wish, status: "ready", error: "" });
      })
      .catch((loadError) => {
        if (!active) return;
        setState({
          slug,
          wish: null,
          status: "error",
          error: loadError?.message || "Could not load this wish. Try again.",
        });
      });

    return () => {
      active = false;
    };
  }, [slug, refreshToken]);

  const retry = useCallback(() => {
    setState(INITIAL_STATE);
    setRefreshToken((value) => value + 1);
  }, []);

  if (!slug) {
    return { wish: null, status: "idle", error: "", retry };
  }

  const current = state.slug === slug ? state : INITIAL_STATE;

  return {
    wish: current.wish,
    status: current.status,
    error: current.error,
    retry,
  };
}
