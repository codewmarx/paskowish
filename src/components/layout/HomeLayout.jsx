import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export default function HomeLayout() {
  useEffect(() => {
    document.title = "PaskoWish";
  }, []);
  return (
    <div className="flex min-h-dvh flex-col bg-[#FFF6E5] text-[#141414]">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
