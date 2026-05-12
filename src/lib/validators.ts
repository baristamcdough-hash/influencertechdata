export interface ValidationResult {
  valid: boolean;
  error?: string;
}

// Known Safaricom prefixes (07xx and 01xx ranges)
const SAFARICOM_PREFIXES = [
  "0700", "0701", "0702", "0703", "0704", "0705", "0706", "0707", "0708", "0709",
  "0710", "0711", "0712", "0713", "0714", "0715", "0716", "0717", "0718", "0719",
  "0720", "0721", "0722", "0723", "0724", "0725", "0726", "0727", "0728", "0729",
  "0740", "0741", "0742", "0743", "0744", "0745", "0746", "0747", "0748", "0749",
  "0750", "0751", "0752", "0753", "0754", "0755", "0756", "0757", "0758", "0759",
  "0768", "0769",
  "0790", "0791", "0792", "0793", "0794", "0795", "0796", "0797", "0798", "0799",
  "0110", "0111", "0112", "0113", "0114", "0115",
];

function isSafaricomNumber(phone: string): boolean {
  const prefix = phone.slice(0, 4);
  return SAFARICOM_PREFIXES.includes(prefix);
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

  // Only Safaricom numbers are supported for M-Pesa STK Push
  if (!isSafaricomNumber(cleaned)) {
    return {
      valid: false,
      error: "Only Safaricom numbers are supported for M-Pesa payments",
    };
  }

  return { valid: true };
}
