export default function FieldRowHeader({ label, optional = false, children }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <p className="text-[13px] font-semibold text-[#D8DCC4]">
        {label}
        {optional && (
          <>
            {" "}
            <span className="font-normal text-[#A6AA94]">(optional)</span>
          </>
        )}
      </p>
      {children}
    </div>
  );
}
