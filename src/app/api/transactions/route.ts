import { NextRequest, NextResponse } from "next/server";
import { getTransactions } from "@/lib/db";

export async function GET(request: NextRequest) {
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
