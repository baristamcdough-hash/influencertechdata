"use client";

import { useState } from "react";
import { Bundle } from "@/lib/bundles";
import { validatePhoneNumber } from "@/lib/validators";
import BundleGrid from "./BundleGrid";
import GiftToggle from "./GiftToggle";
import PaymentButton from "./PaymentButton";

export default function HeroSection() {
  const [phone, setPhone] = useState("");
  const [giftPhone, setGiftPhone] = useState("");
  const [isGift, setIsGift] = useState(false);
  const [selectedBundle, setSelectedBundle] = useState<Bundle | null>(null);
  const [phoneError, setPhoneError] = useState("");
  const [giftPhoneError, setGiftPhoneError] = useState("");

  const handlePhoneChange = (value: string) => {
    setPhone(value);
    if (phoneError) setPhoneError("");
  };

  const handleGiftPhoneChange = (value: string) => {
    setGiftPhone(value);
    if (giftPhoneError) setGiftPhoneError("");
  };

  const handleValidation = (): boolean => {
    let valid = true;

    const phoneResult = validatePhoneNumber(phone);
    if (!phoneResult.valid) {
      setPhoneError(phoneResult.error || "Invalid phone number");
      valid = false;
    }

    if (isGift) {
      const giftResult = validatePhoneNumber(giftPhone);
      if (!giftResult.valid) {
        setGiftPhoneError(giftResult.error || "Invalid phone number");
        valid = false;
      }
    }

    return valid;
  };

  return (
    <section id="buy" className="w-full px-4 sm:px-6 py-8 sm:py-16">
      <div className="max-w-4xl mx-auto text-center mb-8 sm:mb-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-safaricom-green to-neon-accent bg-clip-text text-transparent">
          Instant Data, SMS &amp; Minutes 24/7
        </h2>
        <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
          Get affordable Safaricom data bundles, SMS packages, and airtime minutes delivered instantly to your phone.
        </p>
      </div>

      <div className="max-w-4xl mx-auto glass-strong rounded-2xl p-6 sm:p-8">
        {/* Phone Input */}
        <div className="mb-6">
          <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
            Your M-Pesa Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="e.g. 0712345678 (Safaricom only)"
            value={phone}
            onChange={(e) => handlePhoneChange(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-deep-charcoal/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-safaricom-green/50 focus:border-safaricom-green transition-all text-base"
            maxLength={10}
          />
          <p className="mt-1 text-xs text-gray-500">
            Only Safaricom numbers are supported for M-Pesa payments
          </p>
          {phoneError && (
            <p className="mt-2 text-sm text-red-400">{phoneError}</p>
          )}
        </div>

        {/* Gift Toggle */}
        <GiftToggle
          isGift={isGift}
          onToggle={setIsGift}
          giftPhone={giftPhone}
          onGiftPhoneChange={handleGiftPhoneChange}
          giftPhoneError={giftPhoneError}
        />

        {/* Bundle Selection */}
        <div className="mb-6">
          <BundleGrid
            selectedBundle={selectedBundle}
            onSelect={setSelectedBundle}
          />
        </div>

        {/* Payment Button */}
        <PaymentButton
          selectedBundle={selectedBundle}
          phone={phone}
          giftPhone={isGift ? giftPhone : undefined}
          onValidate={handleValidation}
        />
      </div>
    </section>
  );
}
