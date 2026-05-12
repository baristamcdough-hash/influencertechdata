export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "";

export function getApiBaseUrl(): string {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("itd_api_base_url");
    if (stored) return stored;
  }
  return process.env.NEXT_PUBLIC_API_URL || "";
}
