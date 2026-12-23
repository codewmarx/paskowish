import { Link } from "react-router-dom";

export default function CtaSection() {
  return (
    <section>
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6">
        <div className="rounded-[28px] border-2 border-[#E9EBDB]/10 bg-[#141414] px-6 py-14 text-center text-[#E9EBDB] sm:px-10 sm:py-16">
          <p className="flex items-center justify-center gap-2 text-[11px] font-bold tracking-[0.22em] text-[#A6AA94] uppercase">
            No account needed
          </p>

          <h2 className="font-display mt-5 text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Ready to pin
            <br />
            your first <span className="text-[#FFC300]">wish?</span>
          </h2>

          <p className="mx-auto mt-4 max-w-md leading-relaxed font-medium text-[#A6AA94]">
            Start secret, or sign it loud.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/create"
              className="inline-flex h-11 items-center rounded-lg bg-[#E9EBDB] px-5 text-[15px] font-semibold text-[#1E2115] transition-colors hover:bg-[#D8DCC4] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none"
            >
              Create a Wish
            </Link>
            <Link
              to="/wall"
              className="inline-flex h-11 items-center rounded-lg bg-[#272B1C] px-5 text-[15px] font-semibold text-[#E9EBDB] transition-colors hover:bg-[#2F341F] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none"
            >
              See the Wall
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
