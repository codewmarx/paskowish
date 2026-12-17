import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "cn";

export default function SubpageShell({
  children,
  className = "pt-4 pb-8 sm:pt-6 sm:pb-10",
  width = "max-w-xl",
}) {
  return (
    <div className="flex min-h-dvh flex-col bg-[#1E2115] text-[#E9EBDB] [--ring:#E9EBDB]">
      <main
        className={cn(
          "mx-auto flex w-full flex-1 flex-col px-4 sm:px-6",
          width,
          className,
        )}
      >
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={<Link to="/" />}
            className="relative -ml-6 h-10 text-[13px] text-[#A6AA94] after:absolute after:inset-x-0 after:-inset-y-0.5 after:content-[''] hover:bg-[#272B1C] hover:text-[#E9EBDB]"
          >
            <ArrowLeft />
            Home
          </Button>
        </div>
        {children}
      </main>
    </div>
  );
}
