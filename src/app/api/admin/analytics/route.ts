import { NextRequest, NextResponse } from "next/server";
import { getTransactions } from "@/lib/db";
import { verifyAdminAuth, unauthorizedResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  if (!verifyAdminAuth(request)) {
    return unauthorizedResponse();
  }

  try {
    const allTransactions = getTransactions();
    const today = new Date().toISOString().split("T")[0];

    // Transactions from today
    const todayTransactions = allTransactions.filter((t) =>
      t.createdAt.startsWith(today)
    );

    // Successful transactions today
    const successfulToday = todayTransactions.filter(
      (t) => t.status === "success"
    );

    // Total sales today
    const totalSalesToday = successfulToday.reduce(
      (sum, t) => sum + t.amount,
      0
    );

    // Most popular bundle (all time)
    const bundleCounts: Record<string, number> = {};
    allTransactions.forEach((t) => {
      if (t.status === "success") {
        bundleCounts[t.bundleOffer] = (bundleCounts[t.bundleOffer] || 0) + 1;
      }
    });

    const mostPopularBundle =
      Object.entries(bundleCounts).sort(([, a], [, b]) => b - a)[0]?.[0] ||
      "N/A";

    // Success rate
    const totalTransactions = allTransactions.length;
    const successfulTransactions = allTransactions.filter(
      (t) => t.status === "success"
    ).length;
    const successRate =
      totalTransactions > 0
        ? Math.round((successfulTransactions / totalTransactions) * 100)
        : 0;

    return NextResponse.json({
      totalSalesToday,
      mostPopularBundle,
      totalTransactions,
      successRate,
      todayTransactionsCount: todayTransactions.length,
    });
  } catch (error) {
    console.error("[Analytics] Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch analytics." },
      { status: 500 }
    );
  }
}
