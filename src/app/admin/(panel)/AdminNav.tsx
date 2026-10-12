"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

/** The seven sections, in the same order as the website's menu. */
export function AdminNav({ sections }: { sections: { slug: string; label: string }[] }) {
  const pathname = usePathname();
  const item = "flex min-h-11 flex-none items-center gap-3 rounded-xl px-3.5 text-[0.9375rem] font-semibold transition-colors";

  return (
    <nav aria-label="Sections" className="px-3 pb-2">
      <ul className="flex gap-1 overflow-x-auto lg:block lg:space-y-1 lg:overflow-visible">
        <li className="flex-none">
          <Link href="/admin" aria-current={pathname === "/admin" ? "page" : undefined} className={cn(item, pathname === "/admin" ? "bg-white text-ink" : "text-white/75 hover:bg-white/10 hover:text-white")}>
            Overview
          </Link>
        </li>
        {sections.map((section, index) => {
          const href = `/admin/${section.slug}`;
          const active = pathname === href;
          return (
            <li key={section.slug} className="flex-none">
              <Link href={href} aria-current={active ? "page" : undefined} className={cn(item, active ? "bg-white text-ink" : "text-white/75 hover:bg-white/10 hover:text-white")}>
                <span className={cn("flex size-6 flex-none items-center justify-center rounded-md text-[0.75rem]", active ? "bg-azure-deep text-white" : "bg-white/10")}>
                  {index + 1}
                </span>
                {section.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
