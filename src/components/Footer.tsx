"use client";

export default function Footer() {
  return (
    <footer className="w-full py-6 px-4 sm:px-6 border-t border-white/5 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} InfluencerTech Data Solution. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://wa.me/254746975939"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-500 hover:text-safaricom-green transition-colors"
          >
            WhatsApp Support
          </a>
          <span className="text-gray-700">|</span>
          <span className="text-sm text-gray-500">Till: 8396206</span>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-4 text-center">
        <a
          href="https://wa.me/254717702563"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-gray-400 hover:text-safaricom-green transition-colors font-bold"
        >
          made wt &#x2764;&#xFE0F; by: P.o.Riot&#x1F344;
        </a>
      </div>
    </footer>
  );
}
