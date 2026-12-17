import { cn } from "cn";

export default function FieldCounter({ value, max, align = "center", id, srText }) {
  return (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute right-3 text-[11px] tabular-nums text-[#A6AA94] select-none",
          align === "top" ? "top-2.5" : "top-1/2 -translate-y-1/2",
        )}
      >
        {max == null ? value : `${value}/${max}`}
      </span>
      {id && (
        <span id={id} className="sr-only">
          {srText ?? `${value} of ${max} characters`}
        </span>
      )}
    </>
  );
}
