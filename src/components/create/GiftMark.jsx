export default function GiftMark({ className = "size-4" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="4" y="10" width="16" height="10" rx="1.5" />
      <path d="M12 10v10" />
      <path d="M4 14h16" />
      <path d="M12 10c-1.5-3.4-6-3.1-6-.7 0 1.5 2.4 1.9 6 .7Z" />
      <path d="M12 10c1.5-3.4 6-3.1 6-.7 0 1.5-2.4 1.9-6 .7Z" />
    </svg>
  );
}
