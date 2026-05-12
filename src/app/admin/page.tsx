"use client";

import { useState } from "react";
import AnalyticsCards from "@/components/admin/AnalyticsCards";
import TransactionTable from "@/components/admin/TransactionTable";
import SettingsForm from "@/components/admin/SettingsForm";

const MAINTENANCE_KEY = "itd_maintenance_mode";

export default function AdminDashboard() {
  const [maintenanceMode, setMaintenanceMode] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem(MAINTENANCE_KEY) === "true";
    }
    return false;
  });

  const toggleMaintenance = () => {
    const newValue = !maintenanceMode;
    setMaintenanceMode(newValue);
    if (newValue) {
      localStorage.setItem(MAINTENANCE_KEY, "true");
    } else {
      localStorage.removeItem(MAINTENANCE_KEY);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Dashboard</h1>

      {/* Maintenance Mode Toggle */}
      <div className="glass rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Maintenance Mode
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              When enabled, visitors see a maintenance page instead of the store.
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Note: In demo mode, maintenance state is stored locally in this browser. Connect a backend for cross-device maintenance mode.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`text-xs font-medium px-2 py-1 rounded-full ${
                maintenanceMode
                  ? "bg-red-500/20 text-red-400 border border-red-500/30"
                  : "bg-green-500/20 text-green-400 border border-green-500/30"
              }`}
            >
              {maintenanceMode ? "Active" : "Inactive"}
            </span>
            <button
              onClick={toggleMaintenance}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                maintenanceMode ? "bg-red-500" : "bg-white/20"
              }`}
              role="switch"
              aria-checked={maintenanceMode}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  maintenanceMode ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Analytics Cards */}
      <AnalyticsCards />

      {/* Transaction Table */}
      <TransactionTable />

      {/* Settings Form */}
      <div className="mt-8">
        <SettingsForm />
      </div>
    </div>
  );
}
