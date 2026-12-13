// Shared settings, safe to import from both server and client code.

/**
 * Base URL of the backend API. Set NEXT_PUBLIC_API_BASE in Vercel
 * (Project → Settings → Environment Variables); localhost is only a dev default.
 */
export const API_BASE = (process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000").replace(/\/$/, "");

/** httpOnly cookie that the middleware checks to let a user into private pages. */
export const AUTH_COOKIE = "auth-token";

/**
 * Only allow redirects to paths on this site, so `?next=https://evil.example`
 * or `?next=//evil.example` cannot send a user elsewhere after login.
 */
export function safeNextPath(raw: string | null | undefined, fallback = "/Onboarding"): string {
  if (!raw) return fallback;
  const next = raw.trim();
  if (!next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return fallback;
  return next;
}
