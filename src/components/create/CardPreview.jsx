import { useId } from "react";
import ThemePicker from "@/components/create/ThemePicker";
import WishCard from "@/components/wish/WishCard";

export default function CardPreview({
  wish,
  themeKey,
  onThemeChange,
  className = "",
}) {
  const headingId = useId();

  return (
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
      <div className="order-1 flex items-center gap-2">
        <p className="text-[13px] font-semibold text-[#C4C8B4]">Card theme</p>
        <ThemePicker value={themeKey} onChange={onThemeChange} />
      </div>
      <div className="order-2 mt-4 min-w-0" aria-hidden="true">
        <WishCard wish={wish} />
      </div>
    </aside>
  );
}
