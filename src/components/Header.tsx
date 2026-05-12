"use client";

export default function Header() {
  return (
    <header className="w-full py-4 px-4 sm:px-6 glass sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex flex-col">
          <h1 className="text-lg sm:text-xl font-bold text-safaricom-green">
            InfluencerTech Data Solution
          </h1>
          <span className="text-xs sm:text-sm text-neon-accent opacity-80">
            Bingwa Sokoni
          </span>
        </div>
        <nav className="hidden sm:flex items-center gap-4">
          <a
            href="#bundles"
            className="text-sm text-gray-300 hover:text-safaricom-green transition-colors"
          >
            Bundles
          </a>
          <a
            href="#buy"
            className="text-sm text-gray-300 hover:text-safaricom-green transition-colors"
          >
            Buy Now
          </a>
        </nav>
      </div>
    </header>
  );
}
