const compactNumber = new Intl.NumberFormat("en-PH", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export function formatPeso(digits) {
  const amount = Number(digits || 0);
  if (!Number.isFinite(amount)) return "₱0";
  return `₱${compactNumber.format(amount)}`;
}
