// POST /api/auth/verify  { phone, code }  → verifies the OTP with the backend
// and sets the httpOnly auth cookie used by middleware.ts.
import { NextResponse } from "next/server";
import { API_BASE, AUTH_COOKIE } from "@/lib/config";

const PHONE_RE = /^\+?[1-9]\d{9,14}$/;
const SEVEN_DAYS = 60 * 60 * 24 * 7;

type VerifyResponse = {
  token?: string;
  access_token?: string;
  accessToken?: string;
  authToken?: string;
  user_id?: string | number;
  userId?: string | number;
  id?: string | number;
  user?: { id?: string | number; _id?: string | number; user_id?: string | number } | null;
  detail?: unknown;
  message?: unknown;
};

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { phone?: unknown; code?: unknown } | null;
  const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
  const code = typeof body?.code === "string" ? body.code.trim() : "";
  if (!PHONE_RE.test(phone) || !/^\d{6}$/.test(code)) {
    return NextResponse.json({ error: "Please enter a valid 6-digit OTP" }, { status: 400 });
  }

  let data: VerifyResponse;
  try {
    const res = await fetch(`${API_BASE}/auth/verify-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, code }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    data = (await res.json().catch(() => ({}))) as VerifyResponse;

    if (!res.ok) {
      const error =
        typeof data.detail === "string" ? data.detail : typeof data.message === "string" ? data.message : "Verification failed";
      return NextResponse.json({ error }, { status: res.status >= 400 && res.status < 600 ? res.status : 502 });
    }
  } catch (err) {
    console.error("verify-otp: backend unreachable", err);
    return NextResponse.json({ error: "Could not reach the server. Please try again." }, { status: 502 });
  }

  const token = data.token ?? data.access_token ?? data.accessToken ?? data.authToken;
  if (!token) {
    console.error("verify-otp: backend returned no token");
    return NextResponse.json({ error: "Login failed. Please try again." }, { status: 502 });
  }
  const userId = data.user_id ?? data.userId ?? data.user?.id ?? data.user?._id ?? data.user?.user_id ?? data.id ?? null;

  // The token is also returned in the body because client pages call the backend
  // directly with `Authorization: Bearer`. The cookie is what guards private pages.
  const response = NextResponse.json({ ok: true, token, userId });
  response.cookies.set({
    name: AUTH_COOKIE,
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SEVEN_DAYS,
  });
  return response;
}
