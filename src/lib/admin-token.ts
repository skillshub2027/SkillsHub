/**
 * The signed session token, with no framework imports, so the request proxy
 * and the server code can both use it.
 *
 *   ADMIN_PASSWORD  the password. Without it the admin is switched off.
 *   ADMIN_SECRET    optional; signs the session cookie. Derived from the
 *                   password when absent, so changing the password signs
 *                   everyone out.
 */
import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE = "skillshub_admin";
export const SESSION_DAYS = 7;

const password = () => process.env.ADMIN_PASSWORD ?? "";
const secret = () => process.env.ADMIN_SECRET || createHash("sha256").update(`skillshub-admin:${password()}`).digest("hex");

export const adminEnabled = () => password().length >= 8;

const sign = (value: string) => createHmac("sha256", secret()).update(value).digest("hex");

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function passwordMatches(candidate: string): boolean {
  if (!adminEnabled()) return false;
  // Compare digests so the comparison takes the same time whatever the length.
  const digest = (value: string) => createHash("sha256").update(value).digest("hex");
  return safeEqual(digest(candidate), digest(password()));
}

/** A new token and the moment it stops being valid. */
export function issueToken(): { token: string; expires: Date } {
  const expires = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000;
  const value = String(expires);
  return { token: `${value}.${sign(value)}`, expires: new Date(expires) };
}

export function tokenIsValid(token: string | undefined): boolean {
  if (!adminEnabled() || !token) return false;
  const [value, signature] = token.split(".");
  if (!value || !signature || !safeEqual(signature, sign(value))) return false;
  return Number(value) > Date.now();
}
