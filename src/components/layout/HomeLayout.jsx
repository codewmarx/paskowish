import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export default function HomeLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname === "/wall" || pathname.startsWith("/w/")) {
      document.title = "Wall · PaskoWish";
    } else {
      document.title = "PaskoWish";
    }
  }, [pathname]);

  return (
    <div className="flex min-h-dvh flex-col bg-[#1E2115] text-[#E9EBDB]">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
