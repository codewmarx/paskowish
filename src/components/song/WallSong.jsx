import { useEffect, useRef, useState } from "react";
import { LoaderCircle, Pause, Play, RotateCw } from "lucide-react";
import {
  SONG_PROVIDERS,
  canPreviewSong,
  getSongDisplay,
  resolveSongPreview,
} from "@/lib/songs";

function formatTime(seconds) {
  const total = Math.max(0, Math.floor(seconds || 0));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

function withEmbedAutoplay(src, autoPlay) {
  if (!src || autoPlay) return src;
  try {
    const url = new URL(src);
    url.searchParams.set("autoplay", "0");
    return url.toString();
  } catch {
    return src;
  }
}

// Expanded-card song area. iTunes and YouTube resolve and start once the card
// is opened; Spotify stays display-only.
export default function WallSong({ song, autoPlay = true }) {
  const { title, artist } = getSongDisplay(song);
  const isYouTube = song.provider === SONG_PROVIDERS.YOUTUBE;
  const canPlay = canPreviewSong(song);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState(canPlay ? "loading" : "idle");
  const [descriptor, setDescriptor] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);
  const audioRef = useRef(null);

  const isAudio = status === "ready" && descriptor?.kind === "audio";
  const isEmbed = status === "ready" && descriptor?.kind === "embed";
  const progress =
    duration > 0 ? Math.min(1, Math.max(0, currentTime / duration)) : 0;

  useEffect(() => {
    if (!canPlay) return undefined;

    let active = true;
    resolveSongPreview(song)
      .then((next) => {
        if (!active) return;
        setDescriptor(next);
        setStatus(next ? "ready" : "error");
      })
      .catch(() => {
        if (!active) return;
        setDescriptor(null);
        setStatus("error");
      });

    return () => {
      active = false;
    };
  }, [song, canPlay, attempt]);

  useEffect(() => {
    if (!isAudio) return undefined;
    const audio = audioRef.current;
    if (!audio) return undefined;

    let active = true;

    if (autoPlay) {
      const playPromise = audio.play();
      playPromise
        ?.then(() => {
          if (active) setAutoplayBlocked(false);
        })
        .catch((error) => {
          if (!active) return;
          setPlaying(false);
          if (error?.name === "NotAllowedError") setAutoplayBlocked(true);
        });
    }

    return () => {
      active = false;
      audio.pause();
    };
  }, [isAudio, descriptor?.src, autoPlay]);

  // Browsers block unmuted autoplay on a fresh page until the visitor
  // interacts. Once the modal is open, start the song on the first click or
  // key press inside it so shared links still play with one light touch.
  useEffect(() => {
    if (!autoplayBlocked || !isAudio) return undefined;

    function unlock(event) {
      if (event.type === "keydown" && event.key === "Escape") return;
      const target = event.target;
      if (!(target instanceof Element) || !target.closest('[role="dialog"]')) {
        return;
      }

      const audio = audioRef.current;
      if (!audio || !audio.paused) return;

      audio
        .play()
        .then(() => setAutoplayBlocked(false))
        .catch(() => {});
    }

    document.addEventListener("click", unlock);
    document.addEventListener("keydown", unlock);
    return () => {
      document.removeEventListener("click", unlock);
      document.removeEventListener("keydown", unlock);
    };
  }, [autoplayBlocked, isAudio]);

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      if (audio.ended) audio.currentTime = 0;
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  }

  function retry() {
    setStatus("loading");
    setDescriptor(null);
    setPlaying(false);
    setAutoplayBlocked(false);
    setCurrentTime(0);
    setAttempt((value) => value + 1);
  }

  const artwork = (
    <span
      className={`block shrink-0 overflow-hidden rounded-lg bg-[#2A2420] ${
        isYouTube ? "aspect-video w-24 sm:w-28" : "size-16 sm:size-20"
      }`}
    >
      <img
        src={song.thumbnail}
        alt=""
        loading="lazy"
        className="size-full object-cover"
      />
    </span>
  );

  const label = (
    <span className="block min-w-0 flex-1">
      <span
        className="block truncate text-[14px] leading-tight font-semibold tracking-[-0.01em] text-[#FFFBF0] sm:text-[15px]"
        title={title}
      >
        {title}
      </span>
      <span
        className="mt-1 block truncate text-[12px] leading-tight text-[#FFFBF0]/65"
        title={artist}
      >
        {artist}
      </span>
      {autoplayBlocked && (
        <span className="mt-1 block text-[10px] leading-tight font-medium text-[#FFC300]">
          Tap anywhere to play
        </span>
      )}
      {!canPlay && (
        <span className="mt-2 inline-flex items-center rounded-full border border-white/15 px-2 py-0.5 text-[10px] leading-tight font-medium text-[#FFFBF0]/60">
          Display only
        </span>
      )}
    </span>
  );

  if (!canPlay) {
    return (
      <section
        aria-label={`Song: ${title}`}
        className="flex min-w-0 items-center gap-3 rounded-xl bg-[#1F1B18] p-3 text-[#FFFBF0] sm:gap-4 sm:p-4"
      >
        {artwork}
        {label}
      </section>
    );
  }

  return (
    <section
      aria-label={`Song: ${title}`}
      className="min-w-0 overflow-hidden rounded-xl bg-[#1F1B18] p-3 text-[#FFFBF0] sm:p-4"
    >
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        {artwork}

        <div className="min-w-0 flex-1">
          {label}

          {status === "loading" && (
            <p
              role="status"
              className="mt-2.5 flex items-center gap-1.5 text-[11px] text-[#FFFBF0]/65"
            >
              <LoaderCircle
                className="size-3.5 motion-safe:animate-spin"
                aria-hidden="true"
              />
              Loading preview...
            </p>
          )}

          {status === "error" && (
            <div
              role="alert"
              className="mt-2.5 flex flex-wrap items-center gap-2 rounded-lg bg-white/5 px-2.5 py-1.5 text-[11px] text-[#FF9AA5]"
            >
              <span>Preview unavailable.</span>
              <button
                type="button"
                onClick={retry}
                className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[#FFFBF0] underline decoration-white/30 underline-offset-2 transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[#FFC300] focus-visible:outline-none"
              >
                <RotateCw className="size-3" aria-hidden="true" />
                Try again
              </button>
            </div>
          )}

          {isAudio && (
            <div className="mt-2.5">
              <div
                className="h-1.5 w-full overflow-hidden rounded-full bg-white/15"
                role="presentation"
              >
                <div
                  className="h-full rounded-full bg-[#FFC300] transition-[width] duration-150 ease-linear motion-reduce:transition-none"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[10px] text-[#FFFBF0]/65 tabular-nums">
                <span>{formatTime(currentTime)}</span>
                <span className="sr-only">30-second preview</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>
          )}
        </div>

        {isAudio && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={
              playing
                ? `Pause preview: ${title}`
                : `Play preview: ${title}`
            }
            className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-[#1F1B18] transition-transform hover:scale-105 active:scale-95 focus-visible:ring-2 focus-visible:ring-[#FFC300] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1F1B18] focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100 sm:size-12"
          >
            {playing ? (
              <Pause className="size-5 fill-current" aria-hidden="true" />
            ) : (
              <Play
                className="ml-0.5 size-5 fill-current"
                aria-hidden="true"
              />
            )}
          </button>
        )}
      </div>

      {isAudio && (
        <audio
          ref={audioRef}
          src={descriptor.src}
          autoPlay={autoPlay}
          preload="auto"
          aria-hidden="true"
          className="sr-only"
          onPlay={() => {
            setPlaying(true);
            setAutoplayBlocked(false);
          }}
          onPause={() => setPlaying(false)}
          onLoadedMetadata={(event) => {
            if (Number.isFinite(event.currentTarget.duration)) {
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
      )}

      {isEmbed && (
        <div className="mt-3 overflow-hidden rounded-lg bg-black">
          <div className="relative aspect-video w-full">
            <iframe
              src={withEmbedAutoplay(descriptor.src, autoPlay)}
              title={`Preview: ${title}`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </div>
      )}
    </section>
  );
}
