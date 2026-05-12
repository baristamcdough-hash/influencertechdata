import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

const ADMIN_SESSION_COOKIE = "admin_session";
const SESSION_TOKEN_VALUE = "authenticated";

/**
 * Verify admin API key from Authorization header.
 * Used to protect admin API routes from unauthenticated access.
 */
export function verifyAdminApiKey(request: NextRequest): boolean {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader) return false;

  const adminApiKey = process.env.ADMIN_API_KEY;
  if (!adminApiKey) return false;

  // Support both "Bearer <key>" and raw key
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7)
    : authHeader;

  return token === adminApiKey;
}

/**
 * Check if the request has a valid admin session cookie.
 * Used as a fallback for browser-based admin panel requests.
 */
export function hasAdminSessionCookie(request: NextRequest): boolean {
  const sessionCookie = request.cookies.get(ADMIN_SESSION_COOKIE);
  return sessionCookie?.value === SESSION_TOKEN_VALUE;
}

/**
 * Verify that a request is authenticated for admin access.
 * Checks both API key (for programmatic access) and session cookie (for browser access).
 */
export function verifyAdminAuth(request: NextRequest): boolean {
  return verifyAdminApiKey(request) || hasAdminSessionCookie(request);
}

/**
 * Return a 401 Unauthorized response for unauthenticated admin requests.
 */
export function unauthorizedResponse(): NextResponse {
  return NextResponse.json(
    { error: "Unauthorized. Provide a valid API key or admin session." },
    { status: 401 }
  );
}

/**
 * Validate admin password for login.
 */
export function validateAdminPassword(password: string): boolean {
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) return false;
  return password === adminPassword;
}

/**
 * Set the admin session cookie on a response.
 */
export async function setAdminSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, SESSION_TOKEN_VALUE, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 hours
  });
}

/**
 * Clear the admin session cookie.
 */
export async function clearAdminSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);
}
