import { NextRequest, NextResponse } from "next/server";
import { initiateSTKPush } from "@/lib/mpesa";
import { addTransaction } from "@/lib/db";
import { bundles } from "@/lib/bundles";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { phone, giftPhone, bundleId } = body;

    // Validate phone number
    if (!phone || !/^(07|01)\d{8}$/.test(phone)) {
      return NextResponse.json(
        { error: "Invalid phone number. Must start with 07 or 01 and be 10 digits." },
        { status: 400 }
      );
    }

    // Validate bundle
    const bundle = bundles.find((b) => b.id === bundleId);
    if (!bundle) {
      return NextResponse.json(
        { error: "Invalid bundle selected." },
        { status: 400 }
      );
    }

    const targetNumber = giftPhone || phone;

    // Create pending transaction
    const transaction = addTransaction({
      phoneNumber: phone,
      targetNumber,
      amount: bundle.price,
      bundleType: bundle.category,
      bundleOffer: bundle.offer,
      mpesaReceiptNumber: null,
      checkoutRequestId: null,
      resultCode: null,
      resultDesc: null,
      status: "pending",
    });

    // Initiate STK Push
    const stkResponse = await initiateSTKPush({
      phoneNumber: phone,
      amount: bundle.price,
      accountReference: `ITD-${bundle.id}`,
      transactionDesc: `Purchase ${bundle.offer} bundle`,
    });

    // Update transaction with checkout request ID
    const { updateTransaction } = await import("@/lib/db");
    updateTransaction(transaction.id, {
      checkoutRequestId: stkResponse.CheckoutRequestID,
    });

    return NextResponse.json({
      success: true,
      message: stkResponse.CustomerMessage || "STK Push sent. Check your phone.",
      transactionId: transaction.id,
      checkoutRequestId: stkResponse.CheckoutRequestID,
    });
  } catch (error) {
    console.error("[STK Push] Error:", error);
    return NextResponse.json(
      { error: "Failed to initiate payment. Please try again." },
      { status: 500 }
    );
  }
}
