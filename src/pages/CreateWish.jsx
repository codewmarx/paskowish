import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import CardPreview from "@/components/create/CardPreview";
import GiftMark from "@/components/create/GiftMark";
import ModeSegmented from "@/components/create/ModeSegmented";
import WishFields from "@/components/create/WishFields";
import WishSuccess from "@/components/create/WishSuccess";
import SubpageShell from "@/components/layout/SubpageShell";
import useCreateWishForm from "@/hooks/useCreateWishForm";

export default function CreateWish() {
  const form = useCreateWishForm();

  useEffect(() => {
    document.title = "Create a wish · PaskoWish";
    if (window.matchMedia("(pointer: fine)").matches) {
      document.getElementById("recipient")?.focus({ preventScroll: true });
    }
  }, []);

  const {
    formRef,
    handleSubmit,
    isSubmitting,
    submitted,
    draftRestored,
    handleCreateAnother,
    discardDraft,
  } = form;

  const previewWish = {
    mode: form.mode,
    recipient: form.recipient,
    sender: form.sender,
    codename: form.codename,
    message: form.message,
    hint: form.hint,
    item: form.items[0] ?? null,
    song: form.song,
    themeKey: form.themeKey,
  };

  return (
    <SubpageShell width={submitted ? "max-w-xl" : "max-w-5xl"}>
      <div
        className={
          submitted
            ? ""
            : "grid gap-8 lg:grid-cols-[minmax(0,36rem)_21rem] lg:justify-start lg:gap-16 xl:-ml-6"
        }
      >
        <div className="min-w-0">
          <h1 className="font-display mt-5 text-2xl leading-[1.15] font-extrabold tracking-[-0.03em] sm:mt-6">
            Create a wish<span className="text-[#B9C27E]">.</span>
          </h1>

          {submitted ? (
            <WishSuccess
              wish={submitted}
              onCreateAnother={handleCreateAnother}
            />
          ) : (
            <form
              ref={formRef}
              noValidate
              onSubmit={handleSubmit}
              className="mt-6 flex flex-col gap-4"
            >
              {draftRestored && (
                <div className="flex items-center justify-between gap-3 rounded-lg bg-[#272B1C] px-3 py-2">
                  <p className="text-xs text-[#A6AA94]">Draft restored.</p>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={discardDraft}
                    className="relative h-8 shrink-0 px-2 text-xs text-[#E9EBDB]/80 after:absolute after:inset-x-0 after:-inset-y-1 after:content-[''] hover:bg-white/10 hover:text-[#E9EBDB]"
                  >
                    Discard
                  </Button>
                </div>
              )}
              <ModeSegmented
                value={form.mode}
                onChange={form.handleModeChange}
              />

              <WishFields form={form} />

              <div className="bottom-0 z-10 -mx-4 bg-[#1E2115] px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:static sm:mx-0 sm:bg-transparent sm:px-0 sm:pt-0 sm:pb-0">
                <Button
                  type="submit"
                  size="lg"
                  className="h-11 w-full rounded-lg bg-[#D22B38] font-semibold hover:bg-[#BE2530]"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting || undefined}
                >
                  {isSubmitting ? <Spinner /> : <GiftMark />}
                  {isSubmitting ? "Creating wish" : "Create wish"}
                </Button>
              </div>
            </form>
          )}
        </div>

        {!submitted && (
          <CardPreview
            wish={previewWish}
            themeKey={form.themeKey}
            onThemeChange={form.setThemeKey}
            className="hidden lg:sticky lg:top-6 lg:block lg:self-start lg:pt-28 xl:translate-x-16"
          />
        )}
      </div>
    </SubpageShell>
  );
}
