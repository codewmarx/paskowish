import { useId } from "react";
import WishCard from "@/components/wish/WishCard";

export default function CardPreview({ wish, className = "" }) {
  const headingId = useId();

  return (
    <aside aria-labelledby={headingId} className={className}>
      <h2
        id={headingId}
        className="text-[13px] font-semibold tracking-[0.08em] text-[#A6AA94]"
      >
        Card Preview
      </h2>
      <div className="mt-3" aria-hidden="true">
        <WishCard wish={wish} />
      </div>
    </aside>
  );
}
