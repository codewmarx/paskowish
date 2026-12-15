import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import GiftMark from "@/components/create/GiftMark";
import ModeSegmented from "@/components/create/ModeSegmented";
import WishFields from "@/components/create/WishFields";
import SubpageShell from "@/components/layout/SubpageShell";
import useCreateWishForm from "@/hooks/useCreateWishForm";

export default function CreateWish() {
  const form = useCreateWishForm();
  const { formRef, handleSubmit, isSubmitting } = form;

  return (
    <SubpageShell>
      <h1 className="font-display mt-4 text-2xl leading-tight font-bold tracking-tight sm:mt-5">
        Create a wish<span className="text-[#B9C27E]">.</span>
      </h1>

      <form
        ref={formRef}
        noValidate
        onSubmit={handleSubmit}
        className="mt-5 space-y-4 sm:space-y-5"
      >
        <ModeSegmented value={form.mode} onChange={form.handleModeChange} />

        <WishFields form={form} />

        <Button
          type="submit"
          size="lg"
          className="h-11 w-full rounded-lg"
          disabled={isSubmitting}
        >
          {isSubmitting ? <Spinner /> : <GiftMark />}
          {isSubmitting ? "Creating wish" : "Create wish"}
        </Button>
      </form>
    </SubpageShell>
  );
}
