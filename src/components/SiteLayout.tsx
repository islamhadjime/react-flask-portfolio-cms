import { Suspense, lazy, ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Scene3D = lazy(() => import("@/components/Scene3D"));

const SiteLayout = ({ children }: { children: ReactNode }) => (
  <>
    <Suspense fallback={null}>
      <Scene3D />
    </Suspense>
    <Navbar />
    <main className="relative z-10 min-h-screen">{children}</main>
    <Footer />
  </>
);

export default SiteLayout;
