import { Navigate, Route, Routes } from "react-router-dom";
import HomeLayout from "@/components/layout/HomeLayout";
import ScrollToTop from "@/components/layout/ScrollToTop";
import { Toaster } from "@/components/ui/toast";
import CreateWish from "@/pages/CreateWish";
import Home from "@/pages/Home";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfService from "@/pages/TermsOfService";
import Wall from "@/pages/Wall";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<HomeLayout />}>
          <Route index element={<Home />} />
          <Route path="wall" element={<Wall />} />
          <Route path="w/:slug" element={<Wall />} />
        </Route>
        <Route path="create" element={<CreateWish />} />
        <Route path="privacy" element={<PrivacyPolicy />} />
        <Route path="terms" element={<TermsOfService />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster />
    </>
  );
}
