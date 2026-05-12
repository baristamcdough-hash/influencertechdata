import { NextRequest, NextResponse } from "next/server";
import { getTransactions } from "@/lib/db";
import { verifyAdminAuth, unauthorizedResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  if (!verifyAdminAuth(request)) {
    return unauthorizedResponse();
  }

  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status") || undefined;
    const date = searchParams.get("date") || undefined;

    const transactions = getTransactions({ status, date });

    return NextResponse.json({ transactions });
  } catch (error) {
    console.error("[Transactions] Error fetching transactions:", error);
    return NextResponse.json(
      { error: "Failed to fetch transactions." },
      { status: 500 }
    );
  }
}
