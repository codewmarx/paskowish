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
        {children}
      </main>
    </div>
  );
}
