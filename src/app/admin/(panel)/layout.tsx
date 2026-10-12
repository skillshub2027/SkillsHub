import { ExternalLink, LogOut } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/layout/Logo";
import { sectionList } from "@/content/sections";
import { requireAdmin } from "@/lib/admin-auth";
import { signOut } from "../actions";
import { AdminNav } from "./AdminNav";

export const metadata = { title: { default: "Admin", template: "%s | Admin" }, robots: { index: false, follow: false } };

/** Everything under /admin (except the sign-in page) requires a session. */
export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requireAdmin();

  return (
    <div className="min-h-dvh bg-chalk lg:grid lg:grid-cols-[16.5rem_minmax(0,1fr)]">
      <aside className="on-dark surface-night flex min-w-0 flex-col lg:sticky lg:top-0 lg:h-dvh">
        <div className="flex items-center justify-between gap-4 p-5 lg:block">
          <Link href="/admin" aria-label="Admin home">
            <Logo tone="white" className="h-10" />
          </Link>
          <p className="text-[0.75rem] font-semibold tracking-[0.08em] text-white/50 uppercase lg:mt-6">Website admin</p>
        </div>
        <AdminNav sections={sectionList.map(({ slug, label }) => ({ slug, label }))} />
        <div className="flex gap-2 p-4 lg:mt-auto lg:block lg:space-y-1">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-10 items-center gap-2.5 rounded-xl px-3.5 text-[0.875rem] font-semibold text-white/75 hover:bg-white/10 hover:text-white"
          >
            <ExternalLink aria-hidden className="size-4" />
            Open the website
          </a>
          <form action={signOut}>
            <button
              type="submit"
              className="flex min-h-10 w-full items-center gap-2.5 rounded-xl px-3.5 text-[0.875rem] font-semibold text-white/75 hover:bg-white/10 hover:text-white"
            >
              <LogOut aria-hidden className="size-4" />
              Sign out
            </button>
          </form>
        </div>
      </aside>
      <div className="min-w-0 px-5 pb-20 md:px-10">{children}</div>
    </div>
  );
}
