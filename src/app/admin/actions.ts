"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { adminEnabled, endSession, passwordMatches, startSession } from "@/lib/admin-auth";
import { rateLimit } from "@/lib/rate-limit";

export interface SignInState {
  message: string | null;
}

/** Five attempts per quarter of an hour per address slows password guessing to a crawl. */
const ATTEMPTS = { limit: 5, windowMs: 15 * 60 * 1000 };

export async function signIn(_previous: SignInState, form: FormData): Promise<SignInState> {
  if (!adminEnabled()) return { message: "The admin is not switched on. Set ADMIN_PASSWORD on the server." };

  const requestHeaders = await headers();
  const address = requestHeaders.get("x-real-ip") ?? requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const attempt = rateLimit(`admin-sign-in:${address}`, ATTEMPTS.limit, ATTEMPTS.windowMs);
  if (!attempt.allowed) {
    const minutes = Math.ceil(attempt.retryAfterSeconds / 60);
    return { message: `Too many attempts. Try again in ${minutes} minute${minutes === 1 ? "" : "s"}.` };
  }

  const candidate = form.get("password");
  if (typeof candidate !== "string" || !passwordMatches(candidate)) return { message: "That password is not right." };

  await startSession();
  redirect("/admin");
}

export async function signOut(): Promise<void> {
  await endSession();
  redirect("/admin/login");
}
