import { NextRequest, NextResponse } from "next/server";
import { verifyAdminAuth, unauthorizedResponse } from "@/lib/auth";

// In-memory settings store (in production, use a secure storage mechanism)
const settings: Record<string, string> = {
  MPESA_CONSUMER_KEY: process.env.MPESA_CONSUMER_KEY || "",
  MPESA_CONSUMER_SECRET: process.env.MPESA_CONSUMER_SECRET || "",
  MPESA_PASSKEY: process.env.MPESA_PASSKEY || "",
  MPESA_BUSINESS_SHORT_CODE: process.env.MPESA_BUSINESS_SHORT_CODE || "",
  MPESA_TILL_NUMBER: process.env.MPESA_TILL_NUMBER || "8396206",
  MPESA_CALLBACK_URL: process.env.MPESA_CALLBACK_URL || "",
  MPESA_ENVIRONMENT: process.env.MPESA_ENVIRONMENT || "sandbox",
};

export async function GET(request: NextRequest) {
  if (!verifyAdminAuth(request)) {
    return unauthorizedResponse();
  }
  // Return settings with secrets masked
  const maskedSettings: Record<string, string> = {};
  for (const [key, value] of Object.entries(settings)) {
    if (
      key.includes("SECRET") ||
      key.includes("KEY") ||
      key.includes("PASSKEY")
    ) {
      maskedSettings[key] = value ? `${"*".repeat(8)}${value.slice(-4)}` : "";
    } else {
      maskedSettings[key] = value;
    }
  }

  return NextResponse.json({ settings: maskedSettings });
}

export async function PUT(request: NextRequest) {
  if (!verifyAdminAuth(request)) {
    return unauthorizedResponse();
  }

  try {
    const body = await request.json();
    const { updates } = body;

    if (!updates || typeof updates !== "object") {
      return NextResponse.json(
        { error: "Invalid request body. Provide an 'updates' object." },
        { status: 400 }
      );
    }

    // Only allow updating known settings
    const allowedKeys = Object.keys(settings);
    for (const [key, value] of Object.entries(updates)) {
      if (allowedKeys.includes(key) && typeof value === "string") {
        settings[key] = value;
      }
    }

    return NextResponse.json({
      success: true,
      message: "Settings updated successfully.",
    });
  } catch (error) {
    console.error("[Settings] Error updating settings:", error);
    return NextResponse.json(
      { error: "Failed to update settings." },
      { status: 500 }
    );
  }
}
