import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import HomeLink from "@/components/layout/HomeLink";
import SubpageShell from "@/components/layout/SubpageShell";

export default function Wall() {
  useEffect(() => {
    document.title = "Wall · PaskoWish";
  }, []);
  return (
    <SubpageShell className="py-6">
      <HomeLink />
      <div className="flex flex-1 flex-col justify-center py-12">
        <div className="space-y-4">
          <h1 className="text-2xl font-semibold tracking-tight">
            Wishes land here soon.
          </h1>
          <p className="max-w-md text-[13px] leading-normal text-[#A6AA94]">
            Search, browse, and Surprise Me are next. You can create the first
            wish now.
          </p>
          <div className="pt-4">
            <Button
              size="lg"
              nativeButton={false}
              render={<Link to="/create" />}
              className="h-11 bg-[#E9EBDB] px-4 text-[#1E2115] hover:bg-[#E9EBDB]/90"
            >
              <Gift />
              Create a wish
            </Button>
          </div>
        </div>
      </div>
    </SubpageShell>
  );
}
