"use client";

import { useState } from "react";

const DEFAULT_PASSWORD = "admin";
const PASSWORD_STORAGE_KEY = "itd_admin_password";

export default function AccountPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">(
    "success"
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    // Validate current password
    const storedPassword =
      localStorage.getItem(PASSWORD_STORAGE_KEY) || DEFAULT_PASSWORD;
    if (currentPassword !== storedPassword) {
      setMessage("Current password is incorrect.");
      setMessageType("error");
      return;
    }

    // Validate new passwords match
    if (newPassword !== confirmPassword) {
      setMessage("New passwords do not match.");
      setMessageType("error");
      return;
    }

    // Validate new password is not empty
    if (!newPassword.trim()) {
      setMessage("New password cannot be empty.");
      setMessageType("error");
      return;
    }

    // Store new password
    localStorage.setItem(PASSWORD_STORAGE_KEY, newPassword);
    setMessage("Password updated successfully.");
    setMessageType("success");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Account</h1>

      <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/10 px-4 py-3 max-w-md">
        <p className="text-sm text-yellow-300">
          Demo mode: Password is stored locally in this browser only.
        </p>
      </div>

      <div className="glass rounded-xl p-6 max-w-md">
        <h2 className="text-lg font-semibold text-white mb-4">
          Change Password
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Current Password
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-safaricom-green/50"
              placeholder="Enter current password"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              New Password
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-safaricom-green/50"
              placeholder="Enter new password"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Confirm New Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-safaricom-green/50"
              placeholder="Confirm new password"
            />
          </div>

          {message && (
            <p
              className={`text-sm ${
                messageType === "success" ? "text-green-400" : "text-red-400"
              }`}
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-safaricom-green text-white rounded-lg font-medium hover:bg-safaricom-green/90 transition-colors"
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}
