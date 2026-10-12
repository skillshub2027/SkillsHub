"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

interface SiteChromeProps {
  /** Everything that frames a public page above its content: progress bar, notice, header. */
  top: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}

/** Wraps public pages in the site's header and footer, and leaves the admin area bare. */
export function SiteChrome({ top, footer, children }: SiteChromeProps) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return <>{children}</>;

  return (
    <>
      {top}
      <main id="main" className="flex-1 overflow-x-clip">
        {children}
      </main>
      {footer}
    </>
  );
}
