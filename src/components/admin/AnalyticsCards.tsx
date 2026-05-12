"use client";

import { useEffect, useState, useCallback } from "react";
import { API_BASE_URL } from "@/lib/config";

interface Analytics {
  totalSalesToday: number;
  mostPopularBundle: string;
  totalTransactions: number;
  successRate: number;
}

// Placeholder data shown in demo mode when no backend is configured
const DEMO_ANALYTICS: Analytics = {
  totalSalesToday: 0,
  mostPopularBundle: "N/A",
  totalTransactions: 0,
  successRate: 0,
};

// When no backend is configured, show placeholder data immediately (no fetch needed)
const noBackendConfigured = !API_BASE_URL;

export default function AnalyticsCards() {
  const [analytics, setAnalytics] = useState<Analytics | null>(
    noBackendConfigured ? DEMO_ANALYTICS : null
  );

  const fetchAnalytics = useCallback(() => {
    let cancelled = false;
    fetch(`${API_BASE_URL}/api/admin/analytics`)
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setAnalytics(data);
      })
      .catch((error) => {
        console.error("Failed to fetch analytics:", error);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (noBackendConfigured) return;

    const cleanup = fetchAnalytics();
    const interval = setInterval(fetchAnalytics, 10000);
    return () => {
      cleanup();
      clearInterval(interval);
    };
  }, [fetchAnalytics]);

  if (!analytics) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="glass rounded-xl p-4 animate-pulse">
            <div className="h-4 bg-white/10 rounded w-3/4 mb-2" />
            <div className="h-8 bg-white/10 rounded w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  const cards = [
    {
      label: "Total Sales Today",
      value: `KSh ${analytics.totalSalesToday.toLocaleString()}`,
      color: "text-safaricom-green",
    },
    {
      label: "Most Popular Bundle",
      value: analytics.mostPopularBundle,
      color: "text-neon-accent",
    },
    {
      label: "Total Transactions",
      value: analytics.totalTransactions.toString(),
      color: "text-white",
    },
    {
      label: "Success Rate",
      value: `${analytics.successRate}%`,
      color: "text-safaricom-green",
    },
  ];

  return (
    <div>
      {noBackendConfigured && (
        <div className="mb-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-sm">
          No backend configured. Showing placeholder data. Set NEXT_PUBLIC_API_URL to connect a real backend.
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <div key={card.label} className="glass rounded-xl p-4">
            <p className="text-sm text-gray-400 mb-1">{card.label}</p>
            <p className={`text-2xl font-bold ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
