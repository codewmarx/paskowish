import { SONG_PROVIDERS, getSongDisplay } from "@/lib/songs";

// Passive song strip for compact wall cards: display only, never plays.
export default function WallSongPreview({ song }) {
  if (!song?.title) return null;

  const { title, artist } = getSongDisplay(song);
  const isSquareArt = song.provider !== SONG_PROVIDERS.YOUTUBE;

  return (
    <span className="flex w-full min-w-0 items-center gap-2.5 rounded-[10px] bg-[#1F1B18] p-2 text-[#FFFBF0]">
      <span
        className={`block shrink-0 overflow-hidden rounded-md bg-[#2A2420] ${
          isSquareArt ? "aspect-square w-9" : "aspect-video w-14"
        }`}
      >
        <img
          src={song.thumbnail}
          alt=""
          loading="lazy"
          className="size-full object-cover"
        />
      </span>
      <span className="min-w-0 flex-1 text-left">
        <span
          className="block truncate text-[12px] leading-tight font-semibold tracking-[-0.01em]"
          title={title}
        >
          {title}
        </span>
        <span
          className="mt-1 block truncate text-[10.5px] leading-tight text-[#FFFBF0]/65"
          title={artist}
        >
          {artist}
        </span>
      </span>
    </span>
  );
}
