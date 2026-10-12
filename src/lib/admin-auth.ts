/**
 * Admin sign-in for server components, actions and route handlers.
 *
 * One shared password, set in the environment (see admin-token.ts). A session
 * is a signed expiry time in an HTTP-only cookie; nothing is stored on the
 * server. `src/proxy.ts` turns away unauthenticated requests to /admin before
 * anything renders, and every admin page and endpoint checks again itself.
 */
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, issueToken, tokenIsValid } from "./admin-token";

export { adminEnabled, passwordMatches } from "./admin-token";

export async function startSession(): Promise<void> {
  const { token, expires } = issueToken();
  (await cookies()).set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires,
  });
}

export async function endSession(): Promise<void> {
  (await cookies()).delete(ADMIN_COOKIE);
}

export async function isSignedIn(): Promise<boolean> {
  return tokenIsValid((await cookies()).get(ADMIN_COOKIE)?.value);
}

/** Call first in every admin page: nothing below it runs without a session. */
export async function requireAdmin(): Promise<void> {
  if (!(await isSignedIn())) redirect("/admin/login");
}

/** Browsers send Origin on state-changing requests; refuse ones that come from another site. */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
