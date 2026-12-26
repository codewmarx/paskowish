import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import CardPreview from "@/components/create/CardPreview";
import CreateNoticeDialog from "@/components/create/CreateNoticeDialog";
import ModeSegmented from "@/components/create/ModeSegmented";
import ResetConfirmDialog from "@/components/create/ResetConfirmDialog";
import SendIcon from "@/components/icons/SendIcon";
import WishFields from "@/components/create/WishFields";
import WishSuccess from "@/components/create/WishSuccess";
import SubpageShell from "@/components/layout/SubpageShell";
import HomeLink from "@/components/layout/HomeLink";
import useCreateNotice from "@/hooks/useCreateNotice";
import useCreateWishForm from "@/hooks/useCreateWishForm";
import useDraftRestoredToast from "@/hooks/useDraftRestoredToast";

export default function CreateWish() {
  const form = useCreateWishForm();
  const notice = useCreateNotice();
  const navigate = useNavigate();
  const [resetOpen, setResetOpen] = useState(false);
  useDraftRestoredToast(form.draftRestored, { enabled: !notice.open });

  useEffect(() => {
    document.title = "Create a wish · PaskoWish";
    if (notice.open) return;
    if (window.matchMedia("(pointer: fine)").matches) {
      document
        .querySelector('form input:not([type="radio"])')
        ?.focus({ preventScroll: true });
    }
  }, [notice.open]);

  const {
    formRef,
    handleSubmit,
    isSubmitting,
    submitted,
    handleSuccessDismiss,
  } = form;

  const previewWish = {
    mode: form.mode,
    recipient: form.recipient,
    sender: form.sender,
    codename: form.codename,
    message: form.message,
    item: form.items[0] ?? null,
    song: form.song,
    themeKey: form.themeKey,
  };

  return (
    <>
      <SubpageShell width="max-w-5xl">
        <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[minmax(0,36rem)_21rem] lg:justify-start lg:gap-x-16 lg:gap-y-0 xl:-ml-6 xl:grid-cols-[minmax(0,36rem)_24rem] xl:gap-x-8">
          <div className="relative flex min-h-10 items-center lg:col-start-1 lg:row-start-1 lg:flex-col lg:items-start lg:gap-0">
            <HomeLink className="max-lg:absolute max-lg:top-1/2 max-lg:left-0 max-lg:-mt-5" />
            <h1 className="font-display w-full text-center text-[clamp(1.125rem,6vw,1.5rem)] leading-[1.15] font-extrabold tracking-[-0.03em] lg:mt-6 lg:w-auto lg:text-left lg:text-2xl">
              Create a wish<span className="text-[#B9C27E]">.</span>
            </h1>
          </div>

          <CardPreview
            wish={previewWish}
            themeKey={form.themeKey}
            onThemeChange={form.setThemeKey}
          />

          <div className="min-w-0 lg:col-start-1 lg:row-start-2">
            <form
              ref={formRef}
              noValidate
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 lg:mt-6"
            >
              <ModeSegmented
                value={form.mode}
                onChange={form.handleModeChange}
              />

              <WishFields
                form={form}
                onResetRequest={() => setResetOpen(true)}
              />

              {form.submitError && (
                <p
                  role="alert"
                  className="rounded-lg border border-[#FF9AA5]/40 bg-[#FF9AA5]/10 px-3 py-2 text-xs leading-snug text-[#FF9AA5]"
                >
                  {form.submitError}
                </p>
              )}

              <div className="bottom-0 z-10 -mx-4 bg-[#1E2115] px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:static sm:mx-0 sm:bg-transparent sm:px-0 sm:pt-0 sm:pb-0">
                <Button
                  type="submit"
                  size="lg"
                  className="h-11 w-full rounded-lg bg-[#E9EBDB] font-semibold text-[#1E2115] hover:bg-[#D8DCC4]"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting || undefined}
                >
                  {isSubmitting ? (
                    <Spinner />
                  ) : (
                    <SendIcon className="size-[18px]" aria-hidden="true" />
                  )}
                  {isSubmitting ? "Creating wish" : "Create wish"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </SubpageShell>

      <CreateNoticeDialog
        open={notice.open}
        onOpenChange={notice.onOpenChange}
      />
      <WishSuccess
        wish={submitted}
        onCancel={handleSuccessDismiss}
        onGoToWall={() => navigate("/wall")}
      />
      <ResetConfirmDialog
        open={resetOpen}
        onOpenChange={setResetOpen}
        onConfirm={form.resetDraft}
      />
    </>
  );
}
