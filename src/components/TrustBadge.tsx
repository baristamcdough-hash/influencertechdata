"use client";

export default function TrustBadge() {
  return (
    <section className="w-full px-4 sm:px-6 py-8">
      <div className="max-w-4xl mx-auto flex justify-center">
        <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full glass border border-safaricom-green/30">
          <svg
            className="w-5 h-5 text-neon-accent"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
          <span className="font-semibold text-white text-sm sm:text-base">
            Delivery ni Instant
          </span>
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
      </div>
    </section>
  );
}
