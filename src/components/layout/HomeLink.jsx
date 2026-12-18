import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function HomeLink({ className = "" }) {
  return (
    <Button
      variant="ghost"
      size="sm"
      nativeButton={false}
      render={<Link to="/" />}
      className={`relative h-10 rounded-lg bg-[#272B1C] text-[13px] text-[#E9EBDB] after:absolute after:inset-x-0 after:-inset-y-0.5 after:content-[''] hover:-translate-x-0.5 hover:bg-[#2F341F] hover:text-[#E9EBDB] ${className}`}
    >
      <svg
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        className="size-3.5"
      >
        <path
          d="M16.5 10h-13M8.5 5l-5 5 5 5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      Home
    </Button>
  );
}
