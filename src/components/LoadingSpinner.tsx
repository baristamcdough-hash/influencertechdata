"use client";

export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className="w-10 h-10 border-4 border-safaricom-green/30 border-t-safaricom-green rounded-full animate-spin-slow" />
      <p className="text-sm text-gray-400">Processing payment...</p>
    </div>
  );
}
