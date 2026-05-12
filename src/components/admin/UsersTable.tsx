"use client";

import { useEffect, useState, useCallback } from "react";
import { getApiBaseUrl } from "@/lib/config";

interface UserSummary {
  phoneNumber: string;
  totalTransactions: number;
  lastPurchaseDate: string;
}

interface Transaction {
  phoneNumber: string;
  targetNumber: string;
  createdAt: string;
}

export default function UsersTable() {
  const [users, setUsers] = useState<UserSummary[]>([]);
  const [noBackend, setNoBackend] = useState(true);
  const [loading, setLoading] = useState(false);

  const fetchUsers = useCallback(() => {
    const apiUrl = getApiBaseUrl();
    if (!apiUrl) return () => {};
    let cancelled = false;
    fetch(`${apiUrl}/api/transactions`)
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) {
          const transactions: Transaction[] = data.transactions || [];
          const userMap = new Map<
            string,
            { count: number; lastDate: string }
          >();

          for (const txn of transactions) {
            const phone = txn.targetNumber || txn.phoneNumber;
            const existing = userMap.get(phone);
            if (existing) {
              existing.count += 1;
              if (txn.createdAt > existing.lastDate) {
                existing.lastDate = txn.createdAt;
              }
            } else {
              userMap.set(phone, { count: 1, lastDate: txn.createdAt });
            }
          }

          const aggregated: UserSummary[] = Array.from(
            userMap.entries()
          ).map(([phone, info]) => ({
            phoneNumber: phone,
            totalTransactions: info.count,
            lastPurchaseDate: info.lastDate,
          }));

          setUsers(aggregated);
          setLoading(false);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch users:", error);
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const apiUrl = getApiBaseUrl();
    if (!apiUrl) {
      setNoBackend(true);
      return;
    }
    setNoBackend(false);
    setLoading(true);

    const cleanup = fetchUsers();
    return () => {
      if (cleanup) cleanup();
    };
  }, [fetchUsers]);

  if (loading) {
    return (
      <div className="glass rounded-xl p-6">
        <p className="text-gray-400">Loading users...</p>
      </div>
    );
  }

  return (
    <div className="glass rounded-xl overflow-hidden">
      <div className="p-4 border-b border-white/10">
        <h2 className="text-lg font-semibold text-white">Users</h2>
      </div>
      {noBackend && (
        <div className="mx-4 mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-sm">
          No backend configured. User data is unavailable in demo mode.
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-gray-400">
              <th className="px-4 py-3 text-left">Phone Number</th>
              <th className="px-4 py-3 text-left">Total Transactions</th>
              <th className="px-4 py-3 text-left">Last Purchase</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td
                  colSpan={3}
                  className="px-4 py-8 text-center text-gray-500"
                >
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr
                  key={user.phoneNumber}
                  className="border-b border-white/5 hover:bg-white/5"
                >
                  <td className="px-4 py-3 text-gray-300">
                    {user.phoneNumber}
                  </td>
                  <td className="px-4 py-3 text-white font-medium">
                    {user.totalTransactions}
                  </td>
                  <td className="px-4 py-3 text-gray-300">
                    {new Date(user.lastPurchaseDate).toLocaleString("en-KE", {
                      dateStyle: "short",
                      timeStyle: "short",
                    })}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
