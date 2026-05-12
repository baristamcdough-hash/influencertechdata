import { NextRequest, NextResponse } from "next/server";
import { getTransactionByCheckoutRequestId, updateTransaction } from "@/lib/db";
import { provisionBundle } from "@/lib/provision";
import type { MPesaCallbackBody } from "@/lib/mpesa";

export async function POST(request: NextRequest) {
  try {
    const body: { Body: MPesaCallbackBody } = await request.json();
    const callback = body.Body.stkCallback;

    console.log("[M-Pesa Callback] Received:", JSON.stringify(callback, null, 2));

    const { CheckoutRequestID, ResultCode, ResultDesc, CallbackMetadata } =
      callback;

    // Find the transaction by checkout request ID
    const transaction = getTransactionByCheckoutRequestId(CheckoutRequestID);
    if (!transaction) {
      console.error(
        "[M-Pesa Callback] Transaction not found for CheckoutRequestID:",
        CheckoutRequestID
      );
      return NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" });
    }

    // Extract receipt number from callback metadata
    let mpesaReceiptNumber: string | null = null;
    if (CallbackMetadata?.Item) {
      const receiptItem = CallbackMetadata.Item.find(
        (item) => item.Name === "MpesaReceiptNumber"
      );
      if (receiptItem?.Value) {
        mpesaReceiptNumber = String(receiptItem.Value);
      }
    }

    // Update transaction status
    const status = ResultCode === 0 ? "success" : "failed";
    updateTransaction(transaction.id, {
      status,
      resultCode: ResultCode,
      resultDesc: ResultDesc,
      mpesaReceiptNumber,
    });

    // If payment successful, trigger data provisioning
    if (ResultCode === 0 && mpesaReceiptNumber) {
      try {
        await provisionBundle({
          phoneNumber: transaction.targetNumber,
          bundleType: transaction.bundleType,
          bundleOffer: transaction.bundleOffer,
          transactionId: transaction.id,
          mpesaReceiptNumber,
        });
      } catch (provisionError) {
        console.error("[M-Pesa Callback] Provisioning error:", provisionError);
      }
    }

    // Acknowledge callback to Safaricom
    return NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" });
  } catch (error) {
    console.error("[M-Pesa Callback] Error processing callback:", error);
    return NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" });
  }
}
