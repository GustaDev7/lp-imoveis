import Image from "next/image";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ProblemSection from "./components/ProblemSection";
import SolutionSection from "./components/SolutionSection";
import ServiceSection from "./components/ServiceSection";
import TourSection from "./components/TourSection";
import CtaSection from "./components/CtaSection";
import Footer from "./components/Footer";
import WhatsAppWidget from "./components/WhatsAppWidget";

export default function Home() {
  return (
    <>
      <Header />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <ServiceSection />
      <TourSection />
      <CtaSection />
      <Footer />
      <WhatsAppWidget />
    </>
  );
}