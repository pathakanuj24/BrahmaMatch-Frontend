// POST /api/auth/logout → clears the httpOnly auth cookie.
import { NextResponse } from "next/server";
import { AUTH_COOKIE } from "@/lib/config";

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set({ name: AUTH_COOKIE, value: "", httpOnly: true, path: "/", maxAge: 0 });
  return response;
}
