"use client";

import { Bundle } from "@/lib/bundles";

interface BundleCardProps {
  bundle: Bundle;
  isSelected: boolean;
  onSelect: (bundle: Bundle) => void;
}

export default function BundleCard({ bundle, isSelected, onSelect }: BundleCardProps) {
  return (
    <button
      onClick={() => onSelect(bundle)}
      className={`relative w-full p-4 rounded-xl text-left transition-all duration-200 min-h-[100px] ${
        isSelected
          ? "bg-safaricom-green/20 border-2 border-safaricom-green shadow-lg shadow-safaricom-green/20"
          : "glass border border-white/10 hover:border-safaricom-green/50 hover:bg-white/5"
      }`}
    >
      {isSelected && (
        <div className="absolute top-2 right-2">
          <svg
            className="w-5 h-5 text-safaricom-green"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      )}
      <div className="flex flex-col gap-1">
        <span className="text-lg font-bold text-white">{bundle.offer}</span>
        <span className="text-xl font-bold text-safaricom-green">
          KSh {bundle.price}
        </span>
        <span className="text-xs text-gray-400">{bundle.duration}</span>
        {bundle.description && (
          <span className="text-xs text-gray-500 mt-1">{bundle.description}</span>
        )}
      </div>
    </button>
  );
}
