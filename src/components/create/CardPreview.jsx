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
    <aside aria-labelledby={headingId} className={className}>
      <h2
        id={headingId}
        className="text-[13px] font-semibold tracking-[0.08em] text-[#A6AA94]"
      >
        Card Preview
      </h2>
      <div className="mt-3 flex items-center gap-3">
        <p className="text-[13px] font-semibold text-[#D8DCC4]">Card theme</p>
        <ThemePicker value={themeKey} onChange={onThemeChange} />
      </div>
      <div className="mt-4" aria-hidden="true">
        <WishCard wish={wish} />
      </div>
    </aside>
  );
}
