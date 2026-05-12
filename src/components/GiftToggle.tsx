"use client";

interface GiftToggleProps {
  isGift: boolean;
  onToggle: (value: boolean) => void;
  giftPhone: string;
  onGiftPhoneChange: (value: string) => void;
  giftPhoneError: string;
}

export default function GiftToggle({
  isGift,
  onToggle,
  giftPhone,
  onGiftPhoneChange,
  giftPhoneError,
}: GiftToggleProps) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          role="switch"
          aria-checked={isGift}
          onClick={() => onToggle(!isGift)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            isGift ? "bg-safaricom-green" : "bg-gray-600"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              isGift ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
        <label className="text-sm text-gray-300 cursor-pointer" onClick={() => onToggle(!isGift)}>
          Buy for Another Number
        </label>
      </div>

      {isGift && (
        <div className="mt-4">
          <label htmlFor="gift-phone" className="block text-sm font-medium text-gray-300 mb-2">
            Recipient&apos;s Phone Number
          </label>
          <input
            id="gift-phone"
            type="tel"
            placeholder="e.g. 0712345678 (Safaricom only)"
            value={giftPhone}
            onChange={(e) => onGiftPhoneChange(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-deep-charcoal/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neon-accent/50 focus:border-neon-accent transition-all text-base"
            maxLength={10}
          />
          {giftPhoneError && (
            <p className="mt-2 text-sm text-red-400">{giftPhoneError}</p>
          )}
        </div>
      )}
    </div>
  );
}
