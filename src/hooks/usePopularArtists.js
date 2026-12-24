import { useState } from "react";
import { pickPopularArtists } from "@/lib/songs";

export default function usePopularArtists() {
  const [artists, setArtists] = useState(() => pickPopularArtists());

  function refresh() {
    setArtists((current) => pickPopularArtists(current));
  }

  return { artists, refresh };
}
