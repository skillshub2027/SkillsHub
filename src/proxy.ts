import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, tokenIsValid } from "@/lib/admin-token";

/**
 * Runs before any admin route is rendered. Without a valid session the
 * request is sent to the sign-in page and no admin page is produced at all.
 */
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/admin/login") return NextResponse.next();
  if (tokenIsValid(request.cookies.get(ADMIN_COOKIE)?.value)) return NextResponse.next();

  // Build the address from what the visitor's browser used, which behind the
  // reverse proxy is in the forwarded headers rather than the internal URL.
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? request.nextUrl.host;
  const protocol = request.headers.get("x-forwarded-proto") ?? request.nextUrl.protocol.replace(":", "");
  const response = NextResponse.redirect(`${protocol}://${host}/admin/login`, 307);
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
