import { Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";

export default function CodenamePanel({ codename, onRegenerate }) {
  return (
    <Field className="gap-2">
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-[13px] font-semibold text-[#D8DCC4]">From</p>
        <p className="text-[11px] leading-5 text-[#A6AA94]">
          Real name stays hidden
        </p>
      </div>
      <div className="flex h-10 items-center justify-between gap-2 rounded-lg bg-[#272B1C] px-3">
        <p
          className="min-w-0 flex-1 truncate text-[13px] font-medium"
          title={codename}
        >
          {codename}
        </p>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label="New name: generate a new codename"
          title="Generate a new codename"
          className="relative h-9 shrink-0 px-2 text-xs text-[#E9EBDB]/80 after:absolute after:inset-x-0 after:-inset-y-1 after:content-[''] hover:bg-transparent hover:text-[#E9EBDB] sm:text-[11px]"
          onClick={onRegenerate}
        >
          <Shuffle className="size-3.5 sm:size-3" />
          New name
        </Button>
      </div>
    </Field>
  );
}
