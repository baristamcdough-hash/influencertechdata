import { NextRequest, NextResponse } from "next/server";
import { getTransactionByCheckoutRequestId, updateTransaction } from "@/lib/db";
import { provisionBundle } from "@/lib/provision";
import type { MPesaCallbackBody } from "@/lib/mpesa";

/**
 * Validate that the callback body matches the expected Safaricom M-Pesa structure.
 * In production, IP whitelisting should be configured at the infrastructure level
 * (e.g., via Nginx, Cloudflare, or cloud provider firewall rules) to restrict
 * callbacks to Safaricom's known IP ranges.
 */
function isValidCallbackStructure(body: unknown): body is { Body: MPesaCallbackBody } {
  if (!body || typeof body !== "object") return false;

  const obj = body as Record<string, unknown>;
  if (!obj.Body || typeof obj.Body !== "object") return false;

  const callbackBody = obj.Body as Record<string, unknown>;
  if (!callbackBody.stkCallback || typeof callbackBody.stkCallback !== "object") return false;

  const stkCallback = callbackBody.stkCallback as Record<string, unknown>;

  // Verify required fields exist
  if (typeof stkCallback.MerchantRequestID !== "string") return false;
  if (typeof stkCallback.CheckoutRequestID !== "string") return false;
  if (typeof stkCallback.ResultCode !== "number") return false;
  if (typeof stkCallback.ResultDesc !== "string") return false;

  return true;
}

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.json();

    // Validate callback structure
    if (!isValidCallbackStructure(rawBody)) {
      console.warn("[M-Pesa Callback] Invalid callback structure received");
      return NextResponse.json(
        { ResultCode: 1, ResultDesc: "Invalid callback format" },
        { status: 400 }
      );
    }

    const body = rawBody;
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
      provisioningStatus: ResultCode === 0 ? "pending" : undefined,
    });

    // If payment successful, trigger data provisioning
    if (ResultCode === 0 && mpesaReceiptNumber) {
      try {
        const result = await provisionBundle({
          phoneNumber: transaction.targetNumber,
          bundleType: transaction.bundleType,
          bundleOffer: transaction.bundleOffer,
          transactionId: transaction.id,
          mpesaReceiptNumber,
        });

        updateTransaction(transaction.id, {
          provisioningStatus: result.success ? "provisioned" : "failed",
        });
      } catch (provisionError) {
        console.error("[M-Pesa Callback] Provisioning error:", provisionError);
        updateTransaction(transaction.id, {
          provisioningStatus: "failed",
        });
      }
    }

    // Acknowledge callback to Safaricom
    return NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" });
  } catch (error) {
    console.error("[M-Pesa Callback] Error processing callback:", error);
    return NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" });
  }
}
