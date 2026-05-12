"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

interface SuccessAnimationProps {
  show: boolean;
}

export default function SuccessAnimation({ show }: SuccessAnimationProps) {
  useEffect(() => {
    if (show) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#6EB43F", "#00f5d4", "#ffffff"],
      });
    }
  }, [show]);

  if (!show) return null;

  return (
    <div className="text-center py-4">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-safaricom-green/20 mb-4">
        <svg
          className="w-8 h-8 text-safaricom-green"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>
      <h3 className="text-xl font-bold text-safaricom-green mb-2">Payment Successful!</h3>
      <p className="text-gray-400">Your bundle has been delivered instantly.</p>
    </div>
  );
}
