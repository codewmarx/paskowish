import { Button } from "@/components/ui/button";

export default function CtaSection() {
  return (
    <section className="border-[#141414]">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6">
        <div
          className={`rounded-[28px] bg-[#141414] px-6 py-14 text-center text-[#FFF6E5] sm:px-10 sm:py-16 shadow-[6px_6px_0_#141414]`}
        >
          <p className="flex items-center justify-center gap-2 text-[11px] font-bold tracking-[0.22em] text-[#FFF6E5]/60 uppercase">
            <span className="size-1.5 rounded-full" />
            No account needed
          </p>

          <h2 className="font-display mt-5 text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Ready to pin
            <br />
            your first wish?
          </h2>

          <p className="mx-auto mt-4 max-w-md leading-relaxed font-medium text-[#FFF6E5]/70">
            Start secret, or sign it loud.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button className="h-10 rounded-full border-2 border-[#FFF6E5] bg-[#FFF6E5] px-5 text-base font-bold text-[#141414] transition-transform hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none">
              Create a Wish
            </Button>
            <Button
              variant="outline"
              render={<a href="#wall" />}
              className="h-10 rounded-full border-2 border-[#FFF6E5]/40 bg-transparent px-5 text-base font-bold text-[#FFF6E5] hover:border-[#FFF6E5] hover:bg-white/10 hover:text-[#FFF6E5]"
            >
              See the Wall
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
