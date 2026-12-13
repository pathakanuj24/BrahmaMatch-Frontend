// POST /api/auth/send  { phone }  → asks the backend to send an OTP.
import { NextResponse } from "next/server";
import { API_BASE } from "@/lib/config";

const PHONE_RE = /^\+?[1-9]\d{9,14}$/;

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { phone?: unknown } | null;
  const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
  if (!PHONE_RE.test(phone)) {
    return NextResponse.json({ error: "Please enter a valid phone number (e.g., +919876543210)" }, { status: 400 });
  }

  try {
    const res = await fetch(`${API_BASE}/auth/send-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      return NextResponse.json(
        { error: errorMessage(data, "Failed to send OTP") },
        { status: res.status >= 400 && res.status < 600 ? res.status : 502 },
      );
    }

    // devOtp is only present when the backend runs in dev mode.
    return NextResponse.json({ ok: true, devOtp: data?.devOtp });
  } catch (err) {
    console.error("send-otp: backend unreachable", err);
    return NextResponse.json({ error: "Could not reach the server. Please try again." }, { status: 502 });
  }
}

function errorMessage(data: unknown, fallback: string): string {
  const d = data as { detail?: unknown; message?: unknown } | null;
  if (typeof d?.detail === "string") return d.detail;
  if (typeof d?.message === "string") return d.message;
  return fallback;
}
