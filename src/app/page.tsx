"use client";

import { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TrustBadge from "@/components/TrustBadge";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import MaintenancePage from "@/components/MaintenancePage";

const MAINTENANCE_KEY = "itd_maintenance_mode";

export default function Home() {
  const [isMaintenanceMode] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem(MAINTENANCE_KEY) === "true";
    }
    return false;
  });

  if (isMaintenanceMode) {
    return <MaintenancePage />;
  }

  return (
    <>
      <div className="w-full bg-safaricom-green overflow-hidden">
        <div className="animate-marquee whitespace-nowrap py-2">
          <span className="text-white font-bold text-sm sm:text-base mx-8">
            Hata ukiwa na Okoa
          </span>
          <span className="text-white font-bold text-sm sm:text-base mx-8">
            Hata ukiwa na Okoa
          </span>
          <span className="text-white font-bold text-sm sm:text-base mx-8">
            Hata ukiwa na Okoa
          </span>
          <span className="text-white font-bold text-sm sm:text-base mx-8">
            Hata ukiwa na Okoa
          </span>
        </div>
      </div>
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
