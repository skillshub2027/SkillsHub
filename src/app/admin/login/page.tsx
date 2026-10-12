import { redirect } from "next/navigation";
import { Logo } from "@/components/layout/Logo";
import { TraceField } from "@/components/ui/TraceField";
import { adminEnabled, isSignedIn } from "@/lib/admin-auth";
import { SignInForm } from "./SignInForm";

export const metadata = { title: "Admin sign in", robots: { index: false, follow: false } };

export default async function AdminLoginPage() {
  if (await isSignedIn()) redirect("/admin");

  return (
    <div className="on-dark surface-night relative flex min-h-dvh items-center justify-center overflow-hidden px-5 py-16">
      <div aria-hidden className="dot-grid absolute inset-0" />
      <TraceField layout="hero" className="opacity-60" />
      <div className="relative w-full max-w-md rounded-[2rem] bg-white p-8 text-ink shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)] md:p-10">
        <Logo className="h-12" priority />
        <h1 className="mt-8 font-display text-[1.75rem] font-semibold tracking-[-0.02em]">Website admin</h1>
        <p className="mt-2 text-[0.9375rem] text-charcoal">Sign in to edit the content of the Skills Hub website.</p>
        {adminEnabled() ? (
          <SignInForm />
        ) : (
          <p role="alert" className="mt-8 rounded-2xl bg-chalk p-4 text-[0.9375rem] text-charcoal">
            The admin is switched off because no password is set. Add <code className="font-semibold">ADMIN_PASSWORD</code> (at
            least 8 characters) to the server&rsquo;s environment and restart the site.
          </p>
        )}
      </div>
    </div>
  );
}
