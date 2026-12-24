import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Plus, RotateCw, Search, X } from "lucide-react";
import WallWishCard from "@/components/wish/WallWishCard";
import WallWishModal from "@/components/wish/WallWishModal";
import useWallWishes from "@/hooks/useWallWishes";
import useWishBySlug from "@/hooks/useWishBySlug";

const SKELETON_CARDS = [
  {
    accent: "#FFC300",
    widths: ["w-full", "w-11/12", "w-2/3"],
    hasSong: true,
  },
  {
    accent: "#1D7874",
    widths: ["w-11/12", "w-full", "w-1/2"],
    hasSong: false,
  },
  {
    accent: "#FF8FA3",
    widths: ["w-full", "w-5/6", "w-3/4"],
    hasSong: true,
  },
  {
    accent: "#4F6BC8",
    widths: ["w-11/12", "w-full", "w-2/3"],
    hasSong: false,
  },
  {
    accent: "#D96F17",
    widths: ["w-full", "w-10/12", "w-1/2"],
    hasSong: true,
  },
  {
    accent: "#6C3F7B",
    widths: ["w-11/12", "w-full", "w-3/4"],
    hasSong: false,
  },
];

const paperButtonClass =
  "inline-flex h-11 items-center justify-center gap-2 rounded-lg border-2 border-[#141414] bg-[#FFFBF0] px-4 text-sm font-semibold text-[#141414] shadow-[2px_2px_0_#141414] transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#141414] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF0] focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0";

function WallSkeleton() {
  return (
    <>
      <p role="status" className="sr-only">
        Loading wishes...
      </p>
      <div
        aria-hidden="true"
        className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
      >
        {SKELETON_CARDS.map((card, index) => (
          <div
            key={`${card.accent}-${index}`}
            className="flex h-[15.5rem] flex-col overflow-hidden rounded-[10px] border border-[#141414] bg-[#FFFBF0] p-4 motion-safe:animate-pulse motion-reduce:animate-none"
            style={{ boxShadow: `4px 4px 0 ${card.accent}` }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-1 flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-8 rounded-full bg-[#141414]/10" />
                  <div className="h-2 w-20 rounded-full bg-[#141414]/10" />
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-8 rounded-full bg-[#141414]/10" />
                  <div className="h-2 w-16 rounded-full bg-[#141414]/10" />
                </div>
              </div>
              <div className="h-5 w-14 rounded-full border-2 border-[#141414]/15 bg-[#141414]/5" />
            </div>

            <div className="mt-2.5 h-2 w-28 rounded-full bg-[#141414]/10" />

            <div className="mt-3 space-y-2">
              {card.widths.map((width, rowIndex) => (
                <div
                  key={`${card.accent}-${index}-row-${rowIndex}`}
                  className={`h-2.5 rounded-full bg-[#141414]/10 ${width}`}
                />
              ))}
            </div>

            {card.hasSong && (
              <div className="mt-auto flex items-center gap-2.5 rounded-[10px] border border-[#141414]/10 bg-[#141414]/5 p-2">
                <div className="size-9 shrink-0 rounded-md bg-[#141414]/10" />
                <div className="flex flex-1 flex-col gap-1.5">
                  <div className="h-2 w-1/2 rounded-full bg-[#141414]/10" />
                  <div className="h-2 w-1/3 rounded-full bg-[#141414]/10" />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

function WallPanel({ children }) {
  return (
    <div className="mx-auto mt-5 max-w-xl rounded-lg border-2 border-[#141414] bg-[#FFFBF0] px-5 py-8 text-center text-[#141414] shadow-[4px_4px_0_#6B7452]">
      {children}
    </div>
  );
}

export default function Wall() {
  const { wishes, totalCount, query, setQuery, status, error, retry } =
    useWallWishes();
  const { slug: sharedSlug } = useParams();
  const navigate = useNavigate();
  const {
    wish: sharedWish,
    status: sharedStatus,
    error: sharedError,
    retry: retryShared,
  } = useWishBySlug(sharedSlug);
  const [activeWish, setActiveWish] = useState(null);
  const [dismissedSlug, setDismissedSlug] = useState(null);
  const sharedModalWish =
    sharedSlug && dismissedSlug !== sharedSlug ? sharedWish : null;
  const modalWish = activeWish ?? sharedModalWish;

  function handleQueryChange(event) {
    setActiveWish(null);
    setQuery(event.target.value);
  }

  function handleClearSearch() {
    setActiveWish(null);
    setQuery("");
  }

  function handleRetry() {
    setActiveWish(null);
    retry();
  }

  const trimmedQuery = query.trim();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:pt-20">
      <section className="mx-auto max-w-3xl text-center">
        <h1 className="font-display text-3xl leading-[0.95] font-extrabold tracking-[-0.04em] text-[#E9EBDB] sm:text-4xl lg:text-5xl">
          Wishes on the wall<span className="text-[#B9C27E]">.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed font-medium text-balance text-[#A6AA94] sm:mt-5 sm:text-[15px]">
          Browse every wish by searching for a recipient name.
        </p>
        <div className="mt-5 flex justify-center sm:mt-6">
          <Link
            to="/create"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border-2 border-[#141414] bg-[#E9EBDB] px-4 text-sm font-semibold text-[#1E2115] shadow-[3px_3px_0_#6B7452] transition-transform hover:-translate-y-0.5 hover:bg-[#D8DCC4] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E2115] focus-visible:outline-none active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <span
              className="grid size-5 place-items-center rounded-full bg-[#1E2115] text-[#FFC300]"
              aria-hidden="true"
            >
              <Plus className="size-3.5" strokeWidth={3} />
            </span>
            Create a wish
          </Link>
        </div>
      </section>

      <div className="mx-auto mt-6 max-w-xl sm:mt-7">
        <label htmlFor="wall-search" className="sr-only">
          Search wishes by recipient name
        </label>
        <div className="group relative flex h-14 items-center rounded-lg border-2 border-[#141414] bg-[#FFFBF0] text-[#141414] shadow-[4px_4px_0_#6B7452] transition-all duration-200 ease-out focus-within:-translate-y-0.5 focus-within:shadow-[6px_6px_0_#6B7452] focus-within:ring-2 focus-within:ring-[#E9EBDB]/70 focus-within:ring-offset-2 focus-within:ring-offset-[#1E2115] motion-reduce:transition-none motion-reduce:focus-within:translate-y-0 motion-reduce:focus-within:shadow-[4px_4px_0_#6B7452]">
          <Search
            className="pointer-events-none absolute left-4 size-5 text-[#141414]/65"
            aria-hidden="true"
          />
          <input
            id="wall-search"
            type="search"
            value={query}
            onChange={handleQueryChange}
            placeholder="Search by recipient name"
            autoComplete="off"
            className="h-full w-full min-w-0 rounded-lg bg-transparent pr-12 pl-12 text-[15px] font-medium text-[#141414] outline-none placeholder:text-[#141414]/55 [&::-webkit-search-cancel-button]:hidden"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={handleClearSearch}
              aria-label="Clear search"
              className="absolute right-2 grid size-10 place-items-center rounded-lg text-[#141414]/70 transition-colors hover:bg-[#141414]/10 hover:text-[#141414] focus-visible:ring-2 focus-visible:ring-[#141414] focus-visible:outline-none"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="mt-10 sm:mt-12">
        <p className="text-sm font-medium text-[#A6AA94]">Recent wishes</p>
      </div>

      {sharedSlug && sharedStatus === "error" && (
        <WallPanel>
          <p className="font-display text-lg font-bold tracking-tight">
            Could not open this shared wish.
          </p>
          <p
            role="alert"
            className="mt-2 text-sm leading-relaxed text-[#141414]/70"
          >
            {sharedError}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={retryShared}
              className={paperButtonClass}
            >
              <RotateCw className="size-4" aria-hidden="true" />
              Try again
            </button>
            <button
              type="button"
              onClick={() => navigate("/wall", { replace: true })}
              className={paperButtonClass}
            >
              View the wall
            </button>
          </div>
        </WallPanel>
      )}

      <p role="status" className="sr-only">
        {status === "loading"
          ? "Loading wishes..."
          : status === "ready"
            ? `${wishes.length} ${wishes.length === 1 ? "wish" : "wishes"} shown`
            : ""}
      </p>

      {status === "loading" && <WallSkeleton />}

      {status === "error" && (
        <WallPanel>
          <p className="font-display text-lg font-bold tracking-tight">
            Could not load the wall.
          </p>
          <p
            role="alert"
            className="mt-2 text-sm leading-relaxed text-[#141414]/70"
          >
            {error}
          </p>
          <button
            type="button"
            onClick={handleRetry}
            className={`${paperButtonClass} mt-5`}
          >
            <RotateCw className="size-4" aria-hidden="true" />
            Try again
          </button>
        </WallPanel>
      )}

      {status === "ready" && wishes.length === 0 && (
        <WallPanel>
          {totalCount > 0 && trimmedQuery ? (
            <>
              <p className="font-display text-lg font-bold tracking-tight">
                No wishes found.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#141414]/70">
                No recipient matches "{trimmedQuery}".
              </p>
              <button
                type="button"
                onClick={handleClearSearch}
                className={`${paperButtonClass} mt-5`}
              >
                Clear search
              </button>
            </>
          ) : (
            <>
              <p className="font-display text-lg font-bold tracking-tight">
                No wishes on the wall yet.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#141414]/70">
                Be the first to pin one.
              </p>
              <Link to="/create" className={`${paperButtonClass} mt-5`}>
                Create a wish
              </Link>
            </>
          )}
        </WallPanel>
      )}

      {status === "ready" && wishes.length > 0 && (
        <div className="mt-5 grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
          {wishes.map((wish) => (
            <WallWishCard
              key={wish.id}
              wish={wish}
              onOpen={() => setActiveWish(wish)}
            />
          ))}
        </div>
      )}

      <WallWishModal
        wish={modalWish}
        onOpenChange={(open) => {
          if (open) return;
          setActiveWish(null);
          if (sharedSlug) {
            setDismissedSlug(sharedSlug);
            navigate("/wall", { replace: true });
          }
        }}
      />
    </div>
  );
}
