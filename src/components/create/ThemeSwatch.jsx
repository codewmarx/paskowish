export default function ThemeSwatch({ theme }) {
  return (
    <span
      className="inline-flex h-5 shrink-0 items-center gap-[3px] rounded-full border border-[#E9EBDB]/25 bg-[#1E2115] px-1.5"
      aria-hidden="true"
    >
      {theme.swatches.map((color) => (
        <span
          key={color}
          className="size-2.5 rounded-full ring-1 ring-[#E9EBDB]/15"
          style={{ backgroundColor: color }}
        />
      ))}
    </span>
  );
}
