// Client-side session helpers.
//
// The backend token is kept in two places:
//  - localStorage "authToken": read by client pages to send `Authorization: Bearer` to the backend.
//  - httpOnly cookie "auth-token": set by /api/auth/verify, read by middleware.ts to guard private pages.

const TOKEN_KEYS = ["authToken", "auth-token"];
const SESSION_KEYS = [...TOKEN_KEYS, "userId", "profileComplete", "userProfile"];

export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    for (const key of TOKEN_KEYS) {
      const value = localStorage.getItem(key);
      if (value) return value;
    }
  } catch {
    // storage can be blocked (private mode, disabled cookies)
  }
  return null;
}

export function saveSession(token: string, userId?: string | number | null) {
  try {
    localStorage.setItem("authToken", token);
    if (userId !== undefined && userId !== null) localStorage.setItem("userId", String(userId));
  } catch {
    // ignore storage errors
  }
}

/** Forget the session locally and ask the server to drop the httpOnly cookie. */
export function clearSession() {
  try {
    SESSION_KEYS.forEach((key) => localStorage.removeItem(key));
  } catch {
    // ignore storage errors
  }
  fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
}
