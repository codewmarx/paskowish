import { useEffect, useState } from "react";
import { brutalBorder, brutalShadow } from "@/lib/brutalStyles";

function daysUntilChristmas() {
  const now = new Date();
  const christmas = new Date(now.getFullYear(), 11, 25);
  const diff = christmas - now;

  if (diff <= 0) return "Merry Christmas!";
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  return `${days} day${days === 1 ? "" : "s"} 'til Christmas`;
}

export default function CountdownSticker() {
  const [, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className={`absolute -top-2 right-2 rotate-3 rounded-full bg-[#FFC300] px-4 py-2 text-sm font-black ${brutalBorder} ${brutalShadow}`}
    >
      {daysUntilChristmas()}
    </div>
  );
}
