import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import BrandValue from "@/components/BrandValue";
import Expertise from "@/components/Expertise";
import Process from "@/components/Process";
import Applications from "@/components/Applications";
import TrustSignals from "@/components/TrustSignals";
import ServiceAreas from "@/components/ServiceAreas";
import MaterialQuality from "@/components/MaterialQuality";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Products />
        <BrandValue />
        <Expertise />
        <Process />
        <Applications />
        <TrustSignals />
        <ServiceAreas />
        <MaterialQuality />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
