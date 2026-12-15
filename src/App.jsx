import { Navigate, Route, Routes } from "react-router-dom";
import HomeLayout from "@/components/layout/HomeLayout";
import ScrollToTop from "@/components/layout/ScrollToTop";
import { Toaster } from "@/components/ui/toast";
import CreateWish from "@/pages/CreateWish";
import Home from "@/pages/Home";
import Wall from "@/pages/Wall";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<HomeLayout />}>
          <Route index element={<Home />} />
        </Route>
        <Route path="create" element={<CreateWish />} />
        <Route path="wall" element={<Wall />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster />
    </>
  );
}
