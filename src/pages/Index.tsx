import { Suspense, lazy } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import News from "@/components/News";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import TabBar from "@/components/TabBar";

const Scene3D = lazy(() => import("@/components/Scene3D"));

const Index = () => (
  <>
    <Suspense fallback={null}>
      <Scene3D />
    </Suspense>
    <Navbar />
    <main>
      <Hero />
      <Services />
      <Projects />
      <News />
      <Contact />
    </main>
    <Footer />
    <TabBar />
  </>
);

export default Index;
