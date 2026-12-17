import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function CtaSection() {
  return (
    <section className="bg-[#FFF0F3]">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6">
        <div className="rounded-[28px] bg-[#141414] px-6 py-14 text-center text-white shadow-[6px_6px_0_#141414] sm:px-10 sm:py-16">
          <p className="flex items-center justify-center gap-2 text-[11px] font-bold tracking-[0.22em] text-white/70 uppercase">
            No account needed
          </p>

          <h2 className="font-display mt-5 text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Ready to pin
            <br />
            your first <span className="text-[#FFC300]">wish?</span>
          </h2>

          <p className="mx-auto mt-4 max-w-md leading-relaxed font-medium text-white/70">
            Start secret, or sign it loud.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              nativeButton={false}
              render={<Link to="/create" />}
              className="h-10 rounded-full border-2 border-white bg-white px-5 text-base font-bold text-[#141414] transition-transform hover:bg-white hover:text-[#141414] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
            >
              Create a Wish
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link to="/wall" />}
              className="h-10 rounded-full border-2 border-white/40 bg-transparent px-5 text-base font-bold text-white hover:bg-transparent hover:text-white"
            >
              See the Wall
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
