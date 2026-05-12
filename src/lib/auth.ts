import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import crypto from "crypto";

const ADMIN_SESSION_COOKIE = "admin_session";
const SESSION_MAX_AGE_MS = 60 * 60 * 8 * 1000; // 8 hours in milliseconds

// In-memory store of active session tokens with creation timestamps
const activeSessions = new Map<string, number>();

/**
 * Remove expired sessions from the active sessions map.
 */
function cleanExpiredSessions(): void {
  const now = Date.now();
  for (const [token, createdAt] of activeSessions) {
    if (now - createdAt > SESSION_MAX_AGE_MS) {
      activeSessions.delete(token);
    }
  }
}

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
 * Validates that the cookie value exists in the active sessions map.
 */
export function hasAdminSessionCookie(request: NextRequest): boolean {
  const sessionCookie = request.cookies.get(ADMIN_SESSION_COOKIE);
  if (!sessionCookie?.value) return false;

  cleanExpiredSessions();

  const createdAt = activeSessions.get(sessionCookie.value);
  if (createdAt === undefined) return false;

  // Check if the session has expired
  if (Date.now() - createdAt > SESSION_MAX_AGE_MS) {
    activeSessions.delete(sessionCookie.value);
    return false;
  }

  return true;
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
 * Validate admin password for login using timing-safe comparison.
 */
export function validateAdminPassword(password: string): boolean {
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) return false;

  // Pad both strings to the same length for timing-safe comparison
  const maxLength = Math.max(password.length, adminPassword.length);
  const paddedInput = Buffer.alloc(maxLength, 0);
  const paddedStored = Buffer.alloc(maxLength, 0);
  paddedInput.write(password);
  paddedStored.write(adminPassword);

  return (
    password.length === adminPassword.length &&
    crypto.timingSafeEqual(paddedInput, paddedStored)
  );
}

/**
 * Generate a new session token and set it as a cookie.
 */
export async function setAdminSessionCookie(): Promise<void> {
  const token = crypto.randomBytes(32).toString("hex");

  cleanExpiredSessions();
  activeSessions.set(token, Date.now());

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 hours
  });
}

/**
 * Clear the admin session cookie and invalidate the token.
 */
export async function clearAdminSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(ADMIN_SESSION_COOKIE);

  if (sessionCookie?.value) {
    activeSessions.delete(sessionCookie.value);
  }

  cookieStore.delete(ADMIN_SESSION_COOKIE);
}
