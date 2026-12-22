import { Play } from "lucide-react";
import { SONG_PROVIDERS, getSongDisplay } from "@/lib/songs";

export default function SongRow({ song }) {
  if (!song?.title) return null;

  const { title, artist } = getSongDisplay(song);
  const isSquareArt = song.provider !== SONG_PROVIDERS.YOUTUBE;

  return (
    <div className="flex min-w-0 items-center gap-2.5 rounded-[10px] bg-[#1F1B18] p-2 text-[#FFFBF0] shadow-[inset_0_0_0_1px_rgba(255,251,240,0.08)]">
      <span
        className={`block shrink-0 overflow-hidden rounded-md bg-[#2A2420] ${
          isSquareArt ? "aspect-square w-10" : "aspect-video w-[4.5rem]"
        }`}
      >
        <img
          src={song.thumbnail}
          alt=""
          loading="lazy"
          className="size-full object-cover"
        />
      </span>
      <span className="min-w-0 flex-1">
        <span
          className="block truncate text-[13px] leading-tight font-semibold tracking-[-0.01em] text-[#FFFBF0]"
          title={song.title}
        >
          {title}
        </span>
        <span
          className="mt-1 block truncate text-[11px] leading-tight text-[#FFFBF0]/65"
          title={artist}
        >
          {artist}
        </span>
      </span>
      <span
        className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-[#1F1B18]"
        aria-hidden="true"
      >
        <Play className="ml-0.5 size-3 fill-current" />
      </span>
    </div>
  );
}
