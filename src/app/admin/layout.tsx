"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { API_BASE_URL } from "@/lib/config";

const AUTH_STORAGE_KEY = "itd_admin_auth";
const PASSWORD_STORAGE_KEY = "itd_admin_password";

// Demo mode authentication: When no backend is configured (API_BASE_URL is empty),
// login accepts a hardcoded password ("admin") and stores auth state in localStorage.
// This is intentional for the static demo deployment on GitHub Pages - the admin panel
// does not expose any sensitive data without a real backend, so this provides a
// lightweight gate for the demo UI without requiring server-side auth infrastructure.

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem(AUTH_STORAGE_KEY) === "true";
    }
    return false;
  });
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");

    // If API_BASE_URL is configured, attempt real login
    if (API_BASE_URL) {
      try {
        const res = await fetch(`${API_BASE_URL}/api/admin/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password }),
          credentials: "same-origin",
        });

        if (res.ok) {
          localStorage.setItem(AUTH_STORAGE_KEY, "true");
          setIsAuthenticated(true);
          setPassword("");
        } else {
          const data = await res.json();
          setAuthError(data.error || "Invalid password.");
        }
      } catch {
        setAuthError("Login failed. Please try again.");
      }
    } else {
      // Demo mode: check localStorage for custom password first, fall back to "admin"
      const storedPassword =
        localStorage.getItem(PASSWORD_STORAGE_KEY) || "admin";
      if (password === storedPassword) {
        localStorage.setItem(AUTH_STORAGE_KEY, "true");
        setIsAuthenticated(true);
        setPassword("");
      } else {
        setAuthError("Invalid password.");
      }
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="glass rounded-xl p-8 w-full max-w-sm">
          <h1 className="text-xl font-bold text-white mb-6 text-center">
            Admin Access
          </h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-safaricom-green/50"
              />
            </div>
            {authError && (
              <p className="text-red-400 text-sm">{authError}</p>
            )}
            <button
              type="submit"
              className="w-full py-3 bg-safaricom-green text-white rounded-lg font-medium hover:bg-safaricom-green/90 transition-colors"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  const navItems = [
    { href: "/admin", label: "Dashboard" },
    { href: "/admin/settings", label: "Settings" },
    { href: "/admin/users", label: "Users" },
    { href: "/admin/account", label: "Account" },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 glass border-r border-white/10 p-4 hidden md:block">
        <div className="mb-8">
          <h1 className="text-lg font-bold text-white">ITD Admin</h1>
          <p className="text-xs text-gray-400">Management Panel</p>
        </div>
        <nav className="space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-4 py-2 rounded-lg text-sm transition-colors ${
                pathname === item.href
                  ? "bg-safaricom-green/20 text-safaricom-green"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto pt-8">
          <Link
            href="/"
            className="block px-4 py-2 text-sm text-gray-400 hover:text-white"
          >
            Back to Store
          </Link>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="md:hidden fixed top-0 left-0 right-0 glass border-b border-white/10 p-3 z-50">
        <div className="flex items-center justify-between">
          <h1 className="text-sm font-bold text-white shrink-0">ITD Admin</h1>
          <div className="flex gap-1 overflow-x-auto ml-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1 rounded-lg text-xs whitespace-nowrap shrink-0 ${
                  pathname === item.href
                    ? "bg-safaricom-green/20 text-safaricom-green"
                    : "text-gray-400"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 p-4 md:p-8 mt-12 md:mt-0 overflow-auto">
        {children}
      </main>
    </div>
  );
}
