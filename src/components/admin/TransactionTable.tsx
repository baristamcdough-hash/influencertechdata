"use client";

import { useEffect, useState, useCallback } from "react";
import { getApiBaseUrl } from "@/lib/config";

interface Transaction {
  id: string;
  phoneNumber: string;
  targetNumber: string;
  amount: number;
  bundleType: string;
  bundleOffer: string;
  status: "pending" | "success" | "failed";
  provisioningStatus?: "pending" | "provisioned" | "failed";
  createdAt: string;
}

export default function TransactionTable() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [noBackend, setNoBackend] = useState(true);
  const [loading, setLoading] = useState(false);

  const fetchTransactions = useCallback(() => {
    const apiUrl = getApiBaseUrl();
    if (!apiUrl) return () => {};
    let cancelled = false;
    fetch(`${apiUrl}/api/transactions`)
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) {
          setTransactions(data.transactions || []);
          setLoading(false);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch transactions:", error);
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

    const cleanup = fetchTransactions();
    const interval = setInterval(fetchTransactions, 5000);
    return () => {
      if (cleanup) cleanup();
      clearInterval(interval);
    };
  }, [fetchTransactions]);

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      success: "bg-green-500/20 text-green-400 border border-green-500/30",
      failed: "bg-red-500/20 text-red-400 border border-red-500/30",
      pending: "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30",
    };
    return styles[status] || styles.pending;
  };

  const getProvisioningBadge = (status?: string) => {
    if (!status) return "";
    const styles: Record<string, string> = {
      provisioned: "bg-green-500/20 text-green-400 border border-green-500/30",
      failed: "bg-red-500/20 text-red-400 border border-red-500/30",
      pending: "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30",
    };
    return styles[status] || styles.pending;
  };

  if (loading) {
    return (
      <div className="glass rounded-xl p-6">
        <p className="text-gray-400">Loading transactions...</p>
      </div>
    );
  }

  return (
    <div className="glass rounded-xl overflow-hidden">
      <div className="p-4 border-b border-white/10">
        <h2 className="text-lg font-semibold text-white">Transaction Log</h2>
      </div>
      {noBackend && (
        <div className="mx-4 mt-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-sm">
          No backend configured. Transaction data is unavailable in demo mode.
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-gray-400">
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">Phone</th>
              <th className="px-4 py-3 text-left">Amount</th>
              <th className="px-4 py-3 text-left">Bundle</th>
              <th className="px-4 py-3 text-left">Payment</th>
              <th className="px-4 py-3 text-left">Provisioning</th>
            </tr>
          </thead>
          <tbody>
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                  No transactions yet.
                </td>
              </tr>
            ) : (
              transactions.map((txn) => (
                <tr
                  key={txn.id}
                  className="border-b border-white/5 hover:bg-white/5"
                >
                  <td className="px-4 py-3 text-gray-300">
                    {new Date(txn.createdAt).toLocaleString("en-KE", {
                      dateStyle: "short",
                      timeStyle: "short",
                    })}
                  </td>
                  <td className="px-4 py-3 text-gray-300">{txn.targetNumber}</td>
                  <td className="px-4 py-3 text-white font-medium">
                    KSh {txn.amount}
                  </td>
                  <td className="px-4 py-3 text-gray-300">{txn.bundleOffer}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusBadge(txn.status)}`}
                    >
                      {txn.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {txn.provisioningStatus ? (
                      <span
                        className={`inline-block px-2 py-1 rounded-full text-xs font-medium capitalize ${getProvisioningBadge(txn.provisioningStatus)}`}
                      >
                        {txn.provisioningStatus}
                      </span>
                    ) : (
                      <span className="text-gray-600 text-xs">-</span>
                    )}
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
