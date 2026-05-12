export interface Bundle {
  id: string;
  category: "Daily" | "Hourly" | "High Speed" | "Weekly" | "SMS" | "Minutes";
  offer: string;
  price: number;
  duration: string;
}

export const bundles: Bundle[] = [
  { id: "daily-250mb", category: "Daily", offer: "250 MB", price: 20, duration: "24 Hrs" },
  { id: "hourly-1gb", category: "Hourly", offer: "1 GB", price: 19, duration: "1 Hr" },
  { id: "highspeed-1.5gb", category: "High Speed", offer: "1.5 GB", price: 50, duration: "3 Hrs" },
  { id: "weekly-2.5gb", category: "Weekly", offer: "2.5 GB", price: 300, duration: "7 Days" },
  { id: "sms-200", category: "SMS", offer: "200 SMS", price: 10, duration: "24 Hrs" },
  { id: "minutes-50", category: "Minutes", offer: "50 Mins", price: 51, duration: "Midnight" },
];

export type BundleCategory = "Daily Bundles" | "Buy Many Times" | "SMS/Minutes";

export interface CategoryGroup {
  name: BundleCategory;
  bundles: Bundle[];
}

export function getBundlesByCategory(): CategoryGroup[] {
  return [
    {
      name: "Daily Bundles",
      bundles: bundles.filter((b) => b.category === "Daily" || b.category === "Weekly"),
    },
    {
      name: "Buy Many Times",
      bundles: bundles.filter((b) => b.category === "Hourly" || b.category === "High Speed"),
    },
    {
      name: "SMS/Minutes",
      bundles: bundles.filter((b) => b.category === "SMS" || b.category === "Minutes"),
    },
  ];
}
