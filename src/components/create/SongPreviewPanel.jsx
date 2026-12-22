import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import appleMusicBadge from "@/assets/icons/listen-on-apple-music.svg";
import PreviewBars from "@/components/create/PreviewBars";

function formatTime(seconds) {
  const total = Math.max(0, Math.floor(seconds || 0));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

// Pinned Apple Music preview panel shown above the results list. Play/pause
// only: playback always starts at 0:00 and cannot be scrubbed or trimmed.
export default function SongPreviewPanel({
  id,
  song,
  status,
  descriptor,
}) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);
  const isReady = status === "ready" && descriptor?.kind === "audio";
  const progress = duration > 0 ? currentTime / duration : 0;

  // Start playback once the clip can play; stop on unmount or track change.
  // Keyed remount per track helps, but load state arrives after first mount.
  useEffect(() => {
    if (!isReady) return undefined;
    const audio = audioRef.current;
    if (!audio) return undefined;

    const tryPlay = () => {
      audio.play().catch(() => setPlaying(false));
    };
    if (audio.readyState >= 2) {
      tryPlay();
    } else {
      audio.addEventListener("canplay", tryPlay, { once: true });
    }
    return () => {
      audio.removeEventListener("canplay", tryPlay);
      audio.pause();
    };
  }, [isReady, descriptor?.src]);

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  }

  return (
    <section
      id={id}
      aria-label={`Preview: ${song.title}`}
      className="mx-4 mt-3 mb-3 shrink-0 rounded-[10px] border-2 border-[#141414] bg-[#FFC300] p-3 pb-3.5 text-[#141414]"
    >
      <div className="flex items-center gap-2.5">
        <img
          src={song.thumbnail}
          alt=""
          className="size-10 shrink-0 rounded-[6px] border border-[#141414]/25 object-cover"
        />
        <span className="min-w-0 flex-1">
          <span
            className="block truncate text-[13px] leading-tight font-semibold"
            title={song.title}
          >
            {song.title}
          </span>
          <span
            className="mt-0.5 block truncate text-[11px] leading-tight text-[#141414]/70"
            title={song.artist}
          >
            {song.artist}
          </span>
        </span>
        {isReady && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={
              playing
                ? `Pause preview: ${song.title}`
                : `Play preview: ${song.title}`
            }
            className="grid size-10 shrink-0 place-items-center rounded-full bg-[#141414] text-[#FFFBF0] transition hover:bg-[#262626] motion-safe:active:scale-95 focus-visible:ring-2 focus-visible:ring-[#141414]/60 focus-visible:outline-none"
          >
            {playing ? (
              <Pause className="size-[18px] fill-current" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 size-[18px] fill-current" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {status === "loading" && (
        <p className="pt-2 text-xs text-[#141414]/70">Loading preview…</p>
      )}
      {status === "error" && (
        <p className="pt-2 text-xs font-medium text-[#8F1D2C]">
          Preview unavailable.
        </p>
      )}

      {isReady && (
        <>
          <audio
            ref={audioRef}
            src={descriptor.src}
            preload="auto"
            autoPlay
            aria-hidden="true"
            className="sr-only"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onLoadedMetadata={(event) => {
              if (event.currentTarget.duration) {
                setDuration(event.currentTarget.duration);
              }
            }}
            onTimeUpdate={(event) =>
              setCurrentTime(event.currentTarget.currentTime)
            }
            onEnded={() => {
              setPlaying(false);
              setCurrentTime(0);
            }}
          />
          <PreviewBars
            playing={playing}
            progress={progress}
            scale={1.12}
            className="mt-3 justify-between text-[#141414]"
          />
          <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#141414]/75 tabular-nums">
            <span>{formatTime(currentTime)}</span>
            <span className="sr-only">
              30-second preview, plays from the start
            </span>
            <span>{formatTime(duration)}</span>
          </div>
          {descriptor.attribution && (
            <div className="mt-2.5 flex flex-nowrap items-center justify-center gap-2.5 border-t border-[#141414]/15 pt-2.5">
              <a
                href={descriptor.attribution.href}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 rounded focus-visible:ring-2 focus-visible:ring-[#141414]/60 focus-visible:outline-none"
              >
                {/* Official Apple artwork: keep unmodified (no filters or recoloring). */}
                <img
                  src={appleMusicBadge}
                  alt="Listen on Apple Music"
                  width="121"
                  height="41"
                  className="block h-[30px] w-auto"
                />
              </a>
              <p className="whitespace-nowrap text-[clamp(8.5px,2.8vw,11px)] leading-none text-[#141414]/70">
                {descriptor.attribution.text}
              </p>
            </div>
          )}
        </>
      )}
    </section>
  );
}
