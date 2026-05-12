"use client";

import { useEffect, useState, useCallback } from "react";
import { getApiBaseUrl } from "@/lib/config";

interface Settings {
  [key: string]: string;
}

export default function SettingsForm() {
  const [settings, setSettings] = useState<Settings>({});
  const [editValues, setEditValues] = useState<Settings>({});
  const [showSecrets, setShowSecrets] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Store configuration (localStorage)
  const [tillNumber, setTillNumber] = useState("8396206");
  const [whatsappNumber, setWhatsappNumber] = useState("254746975939");
  const [storeMessage, setStoreMessage] = useState("");

  const apiUrl = getApiBaseUrl();
  const noBackendConfigured = !apiUrl;

  useEffect(() => {
    // Load store config from localStorage
    const storedTill = localStorage.getItem("itd_till_number");
    const storedWhatsapp = localStorage.getItem("itd_whatsapp_number");
    if (storedTill) setTillNumber(storedTill);
    if (storedWhatsapp) setWhatsappNumber(storedWhatsapp);
  }, []);

  const fetchSettings = useCallback(() => {
    const url = getApiBaseUrl();
    if (!url) return () => {};
    let cancelled = false;
    fetch(`${url}/api/admin/settings`)
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) {
          setSettings(data.settings || {});
          setEditValues(data.settings || {});
        }
      })
      .catch((error) => {
        console.error("Failed to fetch settings:", error);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (noBackendConfigured) return;

    const cleanup = fetchSettings();
    return () => {
      cleanup();
    };
  }, [fetchSettings, noBackendConfigured]);

  const handleSaveStoreConfig = () => {
    localStorage.setItem("itd_till_number", tillNumber);
    localStorage.setItem("itd_whatsapp_number", whatsappNumber);
    setStoreMessage("Store configuration saved.");
    setTimeout(() => setStoreMessage(""), 3000);
  };

  const handleSave = async () => {
    const url = getApiBaseUrl();
    if (!url) return;

    setSaving(true);
    setMessage(null);

    try {
      // Only send non-masked values that were changed
      const updates: Settings = {};
      for (const [key, value] of Object.entries(editValues)) {
        if (value !== settings[key] && !value.startsWith("********")) {
          updates[key] = value;
        }
      }

      const res = await fetch(`${url}/api/admin/settings`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ updates }),
      });

      if (res.ok) {
        setMessage({ type: "success", text: "Settings saved successfully." });
        fetchSettings();
      } else {
        setMessage({ type: "error", text: "Failed to save settings." });
      }
    } catch {
      setMessage({ type: "error", text: "An error occurred while saving." });
    } finally {
      setSaving(false);
    }
  };

  const settingLabels: Record<string, string> = {
    MPESA_CONSUMER_KEY: "Consumer Key",
    MPESA_CONSUMER_SECRET: "Consumer Secret",
    MPESA_PASSKEY: "Passkey",
    MPESA_BUSINESS_SHORT_CODE: "Business Short Code",
    MPESA_TILL_NUMBER: "Till Number",
    MPESA_CALLBACK_URL: "Callback URL",
    MPESA_ENVIRONMENT: "Environment",
  };

  const isSecret = (key: string) =>
    key.includes("SECRET") || key.includes("KEY") || key.includes("PASSKEY");

  return (
    <div className="space-y-6">
      {/* Store Configuration (localStorage - works in demo mode) */}
      <div className="glass rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Store Configuration</h2>
        <p className="text-sm text-gray-400 mb-4">
          These settings are stored locally and work without a backend connection.
        </p>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">M-Pesa Till Number</label>
            <input
              type="text"
              value={tillNumber}
              onChange={(e) => setTillNumber(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-safaricom-green/50"
              placeholder="e.g. 8396206"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">WhatsApp Support Number</label>
            <input
              type="text"
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-safaricom-green/50"
              placeholder="e.g. 254746975939"
            />
          </div>
        </div>
        {storeMessage && (
          <p className="mt-3 text-sm text-green-400">{storeMessage}</p>
        )}
        <button
          onClick={handleSaveStoreConfig}
          className="mt-4 w-full py-3 px-4 bg-safaricom-green text-white rounded-lg font-medium hover:bg-safaricom-green/90 transition-colors"
        >
          Save Store Config
        </button>
      </div>

      {/* M-Pesa API Settings (requires backend) */}
      <div className="glass rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-white">M-Pesa API Settings</h2>
          <button
            onClick={() => setShowSecrets(!showSecrets)}
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            {showSecrets ? "Hide Secrets" : "Show Secrets"}
          </button>
        </div>

        {noBackendConfigured && (
          <div className="mb-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-sm">
            No backend configured. Settings cannot be loaded or saved in demo mode. Configure your backend URL in the Backend page.
          </div>
        )}

        <div className="space-y-4">
          {Object.entries(settingLabels).map(([key, label]) => (
            <div key={key}>
              <label className="block text-sm text-gray-400 mb-1">{label}</label>
              <input
                type={isSecret(key) && !showSecrets ? "password" : "text"}
                value={editValues[key] || ""}
                onChange={(e) =>
                  setEditValues((prev) => ({ ...prev, [key]: e.target.value }))
                }
                disabled={noBackendConfigured}
                className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-safaricom-green/50 disabled:opacity-50"
                placeholder={`Enter ${label}`}
              />
            </div>
          ))}
        </div>

        {message && (
          <div
            className={`mt-4 p-3 rounded-lg text-sm ${
              message.type === "success"
                ? "bg-green-500/20 text-green-400"
                : "bg-red-500/20 text-red-400"
            }`}
          >
            {message.text}
          </div>
        )}

        <button
          onClick={handleSave}
          disabled={saving || noBackendConfigured}
          className="mt-6 w-full py-3 px-4 bg-safaricom-green text-white rounded-lg font-medium hover:bg-safaricom-green/90 transition-colors disabled:opacity-50"
        >
          {saving ? "Saving..." : noBackendConfigured ? "Save Unavailable (No Backend)" : "Save Settings"}
        </button>
      </div>
    </div>
  );
}
