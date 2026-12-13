import { useEffect, useState } from "react";

function getTarget() {
  const now = new Date();
  const thisYear = new Date(now.getFullYear(), 11, 25);
  if (now < thisYear) return { target: thisYear, isChristmasDay: false };
  const christmasEnd = new Date(now.getFullYear(), 11, 26);
  if (now < christmasEnd) return { target: thisYear, isChristmasDay: true };
  return {
    target: new Date(now.getFullYear() + 1, 11, 25),
    isChristmasDay: false,
  };
}

function getRemaining() {
  const { target, isChristmasDay } = getTarget();
  return { target, isChristmasDay, ms: Math.max(0, target - Date.now()) };
}

const pad2 = (n) => String(n).padStart(2, "0");

export default function Countdown() {
  const [state, setState] = useState(getRemaining);

  useEffect(() => {
    const id = setInterval(() => setState(getRemaining()), 1000);
    return () => clearInterval(id);
  }, []);

  if (state.isChristmasDay) {
    return (
      <div
        role="timer"
        aria-label="Countdown to Christmas Day"
        className="w-full max-w-[320px] rounded-[24px] border border-white/10 bg-[#141414] px-5 py-4 text-white shadow-[4px_4px_0_#141414]"
      >
        <p className="font-display text-center text-lg leading-none font-extrabold">
          Merry Christmas!
        </p>
      </div>
    );
  }

  const totalSeconds = Math.floor(state.ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const units = [
    { value: pad2(days), label: "days" },
    { value: pad2(hours), label: "hours" },
    { value: pad2(minutes), label: "minutes" },
    { value: pad2(seconds), label: "seconds" },
  ];

  return (
    <div
      role="timer"
      aria-label="Countdown to Christmas Day"
      className="w-full max-w-[320px] rounded-[24px] border border-white/10 bg-[#141414] px-5 py-3.5 text-white"
    >
      <p className="text-center text-[11px] font-medium text-white/50">
        Until{" "}
        {state.target.toLocaleDateString(undefined, { dateStyle: "medium" })}
      </p>
      <div
        aria-hidden="true"
        className="mt-1.5 flex items-start justify-center gap-2.5"
      >
        {units.map((unit, i) => (
          <div key={unit.label} className="flex items-start gap-2.5">
            {i > 0 && (
              <span className="pt-0.5 text-lg leading-none font-bold text-white/35">
                :
              </span>
            )}
            <div className="flex flex-col items-center">
              <span className="font-display text-2xl leading-none font-extrabold tabular-nums">
                {unit.value}
              </span>
              <span className="mt-1 text-[10px] font-medium text-white/45">
                {unit.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
