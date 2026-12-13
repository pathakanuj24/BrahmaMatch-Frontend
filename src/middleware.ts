// middleware.ts
// Sends signed-out visitors of private pages to /login, remembering where they were going.
// Public pages (/, /login, /signup, /api/*, static files) are not matched at all.
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { AUTH_COOKIE } from "@/lib/config";

export function middleware(req: NextRequest) {
  if (req.cookies.get(AUTH_COOKIE)?.value) return NextResponse.next();

  const loginUrl = new URL("/login", req.url);
  loginUrl.searchParams.set("next", req.nextUrl.pathname);
  return NextResponse.redirect(loginUrl);
}

// Private pages. Add new signed-in-only pages here.
export const config = {
  matcher: ["/Dashboard/:path*", "/Onboarding/:path*"],
};
