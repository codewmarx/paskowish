import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

function ModePill({ id, value, title, selected }) {
  return (
    <Label
      htmlFor={id}
      className={`flex h-9 flex-1 cursor-pointer items-center justify-center rounded-full text-[13px] font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#E9EBDB]/40 ${
        selected
          ? "bg-[#14160D] text-[#E9EBDB]"
          : "text-[#A6AA94] hover:text-[#E9EBDB]"
      }`}
    >
      <RadioGroupItem value={value} id={id} className="sr-only" />
      {title}
    </Label>
  );
}

export default function ModeSegmented({ value, onChange }) {
  return (
    <RadioGroup
      value={value}
      onValueChange={onChange}
      aria-label="Mode"
      className="flex gap-0 rounded-full bg-[#2B301F] p-1"
    >
      <ModePill
        id="mode-open"
        value="open"
        title="Open"
        selected={value === "open"}
      />
      <ModePill
        id="mode-secret"
        value="secret"
        title="Secret"
        selected={value === "secret"}
      />
    </RadioGroup>
  );
}
