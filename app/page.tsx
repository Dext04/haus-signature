import Hero from "@/components/Hero";
import BentoPortfolio from "@/components/BentoPortfolio";
import TrustSignals from "@/components/TrustSignals";
import Services from "@/components/Services";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-cream min-h-screen">
      <Hero />
      <BentoPortfolio />
      <TrustSignals />
      <Services />
      <CTA />
      <Footer />
    </main>
  );
}
