export function getCountdownTarget(now = new Date()) {
  const thisYear = new Date(now.getFullYear(), 11, 25);
  if (now < thisYear) return { target: thisYear, isChristmasDay: false };
  const christmasEnd = new Date(now.getFullYear(), 11, 26);
  if (now < christmasEnd) return { target: thisYear, isChristmasDay: true };
  return {
    target: new Date(now.getFullYear() + 1, 11, 25),
    isChristmasDay: false,
  };
}

export function getRemaining() {
  const { target, isChristmasDay } = getCountdownTarget();
  return { target, isChristmasDay, ms: Math.max(0, target - Date.now()) };
}

export const pad2 = (n) => String(n).padStart(2, "0");
