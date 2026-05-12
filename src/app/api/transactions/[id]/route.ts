import { NextRequest, NextResponse } from "next/server";
import { getTransactionById } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const transaction = getTransactionById(id);

    if (!transaction) {
      return NextResponse.json(
        { error: "Transaction not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ transaction });
  } catch (error) {
    console.error("[Transaction] Error fetching transaction:", error);
    return NextResponse.json(
      { error: "Failed to fetch transaction." },
      { status: 500 }
    );
  }
}
