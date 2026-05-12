import axios from "axios";

export interface STKPushRequest {
  phoneNumber: string;
  amount: number;
  accountReference: string;
  transactionDesc: string;
}

export interface STKPushResponse {
  MerchantRequestID: string;
  CheckoutRequestID: string;
  ResponseCode: string;
  ResponseDescription: string;
  CustomerMessage: string;
}

export interface MPesaCallbackMetadataItem {
  Name: string;
  Value?: string | number;
}

export interface MPesaCallbackBody {
  stkCallback: {
    MerchantRequestID: string;
    CheckoutRequestID: string;
    ResultCode: number;
    ResultDesc: string;
    CallbackMetadata?: {
      Item: MPesaCallbackMetadataItem[];
    };
  };
}

function getBaseUrl(): string {
  const environment = process.env.MPESA_ENVIRONMENT || "sandbox";
  return environment === "production"
    ? "https://api.safaricom.co.ke"
    : "https://sandbox.safaricom.co.ke";
}

function getTimestamp(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  return `${year}${month}${day}${hours}${minutes}${seconds}`;
}

function generatePassword(timestamp: string): string {
  const businessShortCode = process.env.MPESA_BUSINESS_SHORT_CODE || "";
  const passkey = process.env.MPESA_PASSKEY || "";
  return Buffer.from(`${businessShortCode}${passkey}${timestamp}`).toString(
    "base64"
  );
}

// Module-level OAuth token cache with TTL-based expiry.
// Daraja tokens are valid for 3600s; we refresh at 3500s to avoid edge cases.
let cachedToken: { token: string; expiresAt: number } | null = null;

export async function getOAuthToken(): Promise<string> {
  if (cachedToken && Date.now() < cachedToken.expiresAt) {
    return cachedToken.token;
  }

  const consumerKey = process.env.MPESA_CONSUMER_KEY || "";
  const consumerSecret = process.env.MPESA_CONSUMER_SECRET || "";
  const baseUrl = getBaseUrl();

  const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString(
    "base64"
  );

  const response = await axios.get(
    `${baseUrl}/oauth/v1/generate?grant_type=client_credentials`,
    {
      headers: {
        Authorization: `Basic ${auth}`,
      },
    }
  );

  const token = response.data.access_token;
  cachedToken = { token, expiresAt: Date.now() + 3500_000 };

  return token;
}

export async function initiateSTKPush(
  request: STKPushRequest
): Promise<STKPushResponse> {
  const token = await getOAuthToken();
  const baseUrl = getBaseUrl();
  const timestamp = getTimestamp();
  const password = generatePassword(timestamp);

  const businessShortCode = process.env.MPESA_BUSINESS_SHORT_CODE || "";
  const tillNumber = process.env.MPESA_TILL_NUMBER || "8396206";
  const callbackUrl = process.env.MPESA_CALLBACK_URL || "";

  // Format phone number to 254 format
  let formattedPhone = request.phoneNumber;
  if (formattedPhone.startsWith("0")) {
    formattedPhone = `254${formattedPhone.slice(1)}`;
  }

  const payload = {
    BusinessShortCode: businessShortCode,
    Password: password,
    Timestamp: timestamp,
    TransactionType: "CustomerBuyGoodsOnline",
    Amount: request.amount,
    PartyA: formattedPhone,
    PartyB: tillNumber,
    PhoneNumber: formattedPhone,
    CallBackURL: callbackUrl,
    AccountReference: request.accountReference,
    TransactionDesc: request.transactionDesc,
  };

  const response = await axios.post(
    `${baseUrl}/mpesa/stkpush/v1/processrequest`,
    payload,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
}
