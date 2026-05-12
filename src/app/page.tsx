import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TrustBadge from "@/components/TrustBadge";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <TrustBadge />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
