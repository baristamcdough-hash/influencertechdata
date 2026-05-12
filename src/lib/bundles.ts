export interface Bundle {
  id: string;
  category: "data-once" | "buy-many" | "sms" | "minutes";
  offer: string;
  price: number;
  duration: string;
  description?: string;
}

export const bundles: Bundle[] = [
  // Data Bundles - Buy Once Daily
  { id: "data-once-250mb-24hrs", category: "data-once", offer: "250MB", price: 20, duration: "24hrs" },
  { id: "data-once-1gb-1hr", category: "data-once", offer: "1GB", price: 19, duration: "1hr" },
  { id: "data-once-1.5gb-3hrs", category: "data-once", offer: "1.5GB", price: 50, duration: "3hrs" },
  { id: "data-once-1.25gb-midnight", category: "data-once", offer: "1.25GB", price: 55, duration: "Till midnight" },
  { id: "data-once-1gb-24hrs", category: "data-once", offer: "1GB", price: 99, duration: "24hrs" },
  { id: "data-once-350mb-7days", category: "data-once", offer: "350MB", price: 49, duration: "7 days" },
  { id: "data-once-2.5gb-7days", category: "data-once", offer: "2.5GB", price: 300, duration: "7 days" },

  // Buy Many Times Offers
  { id: "buy-many-2gb-24hrs", category: "buy-many", offer: "2GB", price: 110, duration: "24hrs" },
  { id: "buy-many-1gb-1hr", category: "buy-many", offer: "1GB", price: 22, duration: "1hr" },
  { id: "buy-many-1.5gb-3hrs", category: "buy-many", offer: "1.5GB", price: 52, duration: "3hrs" },

  // SMS Offers
  { id: "sms-20-24hrs", category: "sms", offer: "20 SMS", price: 5, duration: "24hrs" },
  { id: "sms-200-24hrs", category: "sms", offer: "200 SMS", price: 10, duration: "24hrs" },
  { id: "sms-1000-7days", category: "sms", offer: "1000 SMS", price: 30, duration: "7 days" },

  // Minutes Offers
  { id: "minutes-350flex-2hrs", category: "minutes", offer: "350 flex minutes", price: 21, duration: "2hrs" },
  { id: "minutes-50-midnight", category: "minutes", offer: "50 minutes", price: 51, duration: "Till midnight" },
];

export type BundleCategory =
  | "Data Bundles - Buy Once Daily"
  | "Buy Many Times Offers"
  | "SMS Offers"
  | "Minutes Offers";

export interface CategoryGroup {
  name: BundleCategory;
  bundles: Bundle[];
}

export function getBundles(): Bundle[] {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("itd_custom_bundles");
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        // fall through to defaults
      }
    }
  }
  return bundles;
}

export function getBundlesByCategory(): CategoryGroup[] {
  const allBundles = getBundles();
  return [
    {
      name: "Data Bundles - Buy Once Daily",
      bundles: allBundles.filter((b) => b.category === "data-once"),
    },
    {
      name: "Buy Many Times Offers",
      bundles: allBundles.filter((b) => b.category === "buy-many"),
    },
    {
      name: "SMS Offers",
      bundles: allBundles.filter((b) => b.category === "sms"),
    },
    {
      name: "Minutes Offers",
      bundles: allBundles.filter((b) => b.category === "minutes"),
    },
  ];
}
