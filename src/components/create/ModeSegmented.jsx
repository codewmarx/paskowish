import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

function ModePill({ id, value, title, selected }) {
  return (
    <Label
      htmlFor={id}
      className={`relative flex h-9 flex-1 cursor-pointer items-center justify-center rounded-full text-[13px] transition-colors after:absolute after:inset-x-0 after:-inset-y-1 after:content-[''] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#E9EBDB]/40 ${
        selected
          ? "bg-[#14160D] font-semibold text-[#D8DCC4]"
          : "font-medium text-[#A6AA94] hover:text-[#E9EBDB]"
      }`}
    >
      <RadioGroupItem value={value} id={id} className="sr-only" />
      {title}
    </Label>
  );
}

export default function ModeSegmented({ value, onChange }) {
  return (
    <div className="space-y-2">
      <RadioGroup
        value={value}
        onValueChange={onChange}
        aria-label="Mode"
        aria-describedby="mode-help"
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
      <p id="mode-help" className="text-xs leading-5 text-[#A6AA94]">
        {value === "secret"
          ? "Only a codename shows. Still on the public wall."
          : "Your name shows. Every wish is on the public wall."}
      </p>
    </div>
  );
}
