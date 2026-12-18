import { useId } from "react";
import ThemePicker from "@/components/create/ThemePicker";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import WishCard from "@/components/wish/WishCard";

export default function CardPreview({
  wish,
  themeKey,
  onThemeChange,
  className = "",
}) {
  const headingId = useId();

  return (
    <div className="max-lg:contents lg:sticky lg:top-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start lg:pt-28 xl:translate-x-16">
      <div className="flex items-center gap-2 max-lg:-mb-4">
        <p className="text-[13px] font-semibold text-[#C4C8B4]">Card theme</p>
        <ThemePicker value={themeKey} onChange={onThemeChange} />
      </div>
      <aside
        aria-labelledby={headingId}
        className={`flex min-w-0 flex-col ${className}`}
      >
        <h2
          id={headingId}
          className="order-3 mt-2 text-right text-[11px] font-semibold tracking-[0.08em] text-[#E9EBDB]/55"
        >
          Card Preview
        </h2>
        <div className="relative order-2 mt-4 max-lg:mt-0 min-w-0">
          <div aria-hidden="true">
            <WishCard wish={wish} messageScrollable />
          </div>
          <Popover>
            <PopoverTrigger
              aria-label="About sharing this wish"
              className="absolute right-5 bottom-5 size-9 cursor-pointer rounded-lg transition-transform outline-none focus-visible:ring-2 focus-visible:ring-[#141414] active:scale-95"
            />
            <PopoverContent side="top" align="end" sideOffset={10}>
              Submit this wish first. Sharing opens right after.
            </PopoverContent>
          </Popover>
        </div>
      </aside>
    </div>
  );
}
