export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function validatePhoneNumber(phone: string): ValidationResult {
  const cleaned = phone.replace(/\s/g, "");

  if (!cleaned) {
    return { valid: false, error: "Phone number is required" };
  }

  if (!/^\d+$/.test(cleaned)) {
    return { valid: false, error: "Phone number must contain only digits" };
  }

  if (cleaned.length !== 10) {
    return { valid: false, error: "Phone number must be exactly 10 digits" };
  }

  if (!cleaned.startsWith("07") && !cleaned.startsWith("01")) {
    return { valid: false, error: "Phone number must start with 07 or 01" };
  }

  // Accept all 07xx and 01xx numbers broadly.
  // Safaricom allocations change over time, so we let the M-Pesa API
  // be the authoritative validator for carrier eligibility.
  return { valid: true };
}
