"use client";

export default function MaintenancePage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="glass rounded-2xl p-10 max-w-md w-full text-center">
        {/* Wrench/tools icon */}
        <div className="mb-6 flex justify-center">
          <svg
            className="w-16 h-16 text-safaricom-green"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.048.58.024 1.194-.14 1.743"
            />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-white mb-3">
          Service Maintenance
        </h1>
        <p className="text-gray-400 text-sm leading-relaxed">
          We are currently performing scheduled maintenance. Please check back
          shortly.
        </p>

        <div className="mt-8 pt-6 border-t border-white/10">
          <p className="text-xs text-gray-500">
            Thank you for your patience.
          </p>
        </div>
      </div>
    </div>
  );
}
