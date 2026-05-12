"use client";

import { useState } from "react";
import axios from "axios";
import { Bundle } from "@/lib/bundles";
import { API_BASE_URL } from "@/lib/config";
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
  const [error, setError] = useState<string | null>(null);

  const pollTransactionStatus = async (transactionId: string) => {
    const maxAttempts = 30;
    const interval = 3000;

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      await new Promise((resolve) => setTimeout(resolve, interval));

      try {
        const res = await axios.get(`${API_BASE_URL}/api/transactions/${transactionId}`);
        const { transaction } = res.data;

        if (transaction.status === "success") {
          return "success";
        }
        if (transaction.status === "failed") {
          return "failed";
        }
      } catch {
        // Continue polling on error
      }
    }
    return "timeout";
  };

  const handlePayment = async () => {
    if (!selectedBundle) return;
    if (!onValidate()) return;

    setIsLoading(true);
    setIsSuccess(false);
    setError(null);

    try {
      const response = await axios.post(`${API_BASE_URL}/api/mpesa/stkpush`, {
        phone,
        giftPhone: giftPhone || undefined,
        bundleId: selectedBundle.id,
      });

      if (response.data.success) {
        // Poll for transaction status
        const status = await pollTransactionStatus(response.data.transactionId);

        if (status === "success") {
          setIsSuccess(true);
        } else if (status === "failed") {
          setError("Payment failed. Please try again.");
        } else {
          setError("Payment timed out. Check your M-Pesa messages.");
        }
      } else {
        setError(response.data.error || "Failed to initiate payment.");
      }
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.data?.error) {
        setError(err.response.data.error);
      } else {
        setError("Failed to initiate payment. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="mt-6">
        <LoadingSpinner />
        <p className="text-center text-sm text-gray-400 mt-2">
          Check your phone for the M-Pesa prompt...
        </p>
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
      {error && (
        <div className="mb-3 p-3 rounded-lg bg-red-500/20 border border-red-500/30 text-red-400 text-sm">
          {error}
        </div>
      )}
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
          M-Pesa prompt will be sent to {phone}
          {giftPhone && `. Bundle will be delivered to ${giftPhone}`}
        </p>
      )}
    </div>
  );
}
