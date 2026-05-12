"use client";

import { useState } from "react";
import { Bundle } from "@/lib/bundles";
import LoadingSpinner from "./LoadingSpinner";
import SuccessAnimation from "./SuccessAnimation";

interface PaymentButtonProps {
  selectedBundle: Bundle | null;
  phone: string;
  giftPhone?: string;
  onValidate: () => boolean;
}

export default function PaymentButton({
  selectedBundle,
  phone,
  giftPhone,
  onValidate,
}: PaymentButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePayment = async () => {
    if (!selectedBundle) return;
    if (!onValidate()) return;

    setIsLoading(true);
    setIsSuccess(false);

    try {
      // Simulate STK push API call
      await new Promise((resolve) => setTimeout(resolve, 3000));

      // In production, this would call:
      // const response = await axios.post("/api/mpesa/stkpush", {
      //   phone,
      //   giftPhone,
      //   amount: selectedBundle.price,
      //   bundleId: selectedBundle.id,
      // });

      setIsSuccess(true);
    } catch {
      // Error handling would go here
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="mt-6">
        <LoadingSpinner />
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="mt-6">
        <SuccessAnimation show={isSuccess} />
      </div>
    );
  }

  return (
    <div className="mt-6">
      <button
        onClick={handlePayment}
        disabled={!selectedBundle}
        className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-200 min-h-[56px] ${
          selectedBundle
            ? "bg-safaricom-green text-white hover:bg-safaricom-green/90 active:scale-[0.98] animate-pulse-glow"
            : "bg-gray-700 text-gray-400 cursor-not-allowed"
        }`}
      >
        {selectedBundle
          ? `Pay KSh ${selectedBundle.price} with M-Pesa`
          : "Select a bundle to continue"}
      </button>
      {selectedBundle && phone && (
        <p className="text-xs text-gray-500 text-center mt-2">
          STK push will be sent to {giftPhone || phone}
        </p>
      )}
    </div>
  );
}
