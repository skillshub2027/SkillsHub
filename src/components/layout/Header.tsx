"use client";

import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { mainNav, primaryCta, secondaryNav } from "@/content/navigation";
import type { Category } from "@/content/types";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { t } from "@/i18n";
import { Logo } from "./Logo";

interface HeaderProps {
  categories: Pick<Category, "id" | "slug" | "name">[];
}

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * A floating bar that rides above every page. It tucks away while you read
 * down and returns the moment you scroll back up.
 */
export function Header({ categories }: HeaderProps) {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const panelRef = useRef<HTMLLIElement>(null);
  const menuRef = useRef<HTMLDialogElement>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 24);
    if (latest > 480 && latest > previous + 4) setHidden(true);
    else if (latest < previous - 4 || latest <= 480) setHidden(false);
  });

  // Close the programs panel on outside click or Escape.
  useEffect(() => {
    if (!panelOpen) return;
    const onPointer = (event: PointerEvent) => {
      if (!panelRef.current?.contains(event.target as Node)) setPanelOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPanelOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [panelOpen]);

  const closeAll = () => {
    setPanelOpen(false);
    menuRef.current?.close();
  };

  return (
    // Zero height: the bar floats over the page instead of pushing it down.
    <header className="sticky top-0 z-40 h-0">
      <motion.div
        className="shell pt-3"
        animate={{ y: hidden && !panelOpen ? "-140%" : 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onFocusCapture={() => setHidden(false)}
      >
        <div
          className={cn(
            "flex h-16 items-center justify-between gap-2 rounded-full border bg-white/90 ps-4 pe-2 sm:gap-3 sm:ps-5 backdrop-blur-xl transition-[box-shadow,background-color,border-color] duration-500 sm:gap-6",
            scrolled
              ? "border-line shadow-[0_14px_40px_-16px_rgba(11,21,38,0.35)]"
              : "border-white/60 shadow-[0_10px_40px_-18px_rgba(0,0,0,0.5)]",
          )}
        >
          <Link href="/" className="flex h-11 flex-none items-center" aria-label={`${t.nav.home}: Skills Hub Academy`} onClick={closeAll}>
            <Logo priority className="h-8 min-[24rem]:h-9 sm:h-10" />
          </Link>

          <nav aria-label="Main" className="hidden nav:block">
            <ul className="flex items-center" onMouseLeave={() => setHovered(null)}>
              {mainNav.map((item) => {
                const active = isActive(pathname, item.href);
                const highlight = hovered === item.href || (hovered === null && active);
                const linkClass = cn(
                  "relative z-10 flex h-10 items-center px-3 text-[0.9375rem] font-semibold whitespace-nowrap transition-colors duration-200",
                  active ? "text-azure-deep" : "text-ink",
                );
                // One pill slides between items, following the pointer and resting on the current page.
                const pill = highlight ? (
                  <motion.span
                    layoutId="nav-pill"
                    aria-hidden
                    className={cn("absolute inset-0 rounded-full", active && hovered === null ? "bg-sky" : "bg-chalk-deep/80")}
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                ) : null;

                if (item.panel !== "programs") {
                  return (
                    <li key={item.href} className="relative" onMouseEnter={() => setHovered(item.href)}>
                      {pill}
                      <Link href={item.href} className={linkClass} aria-current={active ? "page" : undefined}>
                        {item.label}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li
                    key={item.href}
                    ref={panelRef}
                    className="relative"
                    onMouseEnter={() => {
                      setHovered(item.href);
                      setPanelOpen(true);
                    }}
                    onMouseLeave={() => setPanelOpen(false)}
                  >
                    {pill}
                    <div className="relative z-10 flex items-center">
                      <Link href={item.href} className={cn(linkClass, "pe-0.5")} aria-current={active ? "page" : undefined} onClick={closeAll}>
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={panelOpen}
                        aria-controls="programs-panel"
                        aria-label={t.nav.browseByCategory}
                        // Keyboard toggles; a pointer has usually opened the panel by hovering already, so its click keeps it open.
                        onClick={(event) => setPanelOpen((open) => (event.detail === 0 ? !open : true))}
                        className="flex size-8 items-center justify-center rounded-full text-ink"
                      >
                        <ChevronDown aria-hidden className={cn("size-4 transition-transform duration-300", panelOpen && "rotate-180")} />
                      </button>
                    </div>

                    <AnimatePresence>
                      {panelOpen ? (
                        <motion.div
                          id="programs-panel"
                          className="absolute start-1/2 top-full w-[42rem] pt-4"
                          initial={{ opacity: 0, y: 10, x: "-50%", scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, x: "-50%", scale: 1 }}
                          exit={{ opacity: 0, y: 6, x: "-50%", scale: 0.98 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <div className="grid grid-cols-[1.45fr_1fr] overflow-hidden rounded-3xl border border-line bg-white shadow-[0_30px_70px_-24px_rgba(11,21,38,0.45)]">
                            <div className="p-6">
                              <p className="px-3 text-[0.8125rem] font-semibold text-mute">{t.nav.browseByCategory}</p>
                              <ul className="mt-2">
                                {categories.map((category) => (
                                  <li key={category.id}>
                                    <Link
                                      href={`/programs?category=${category.slug}`}
                                      onClick={closeAll}
                                      className="group/cat flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 font-semibold transition-colors hover:bg-chalk hover:text-azure-deep"
                                    >
                                      <span className="flex items-center gap-3">
                                        <span aria-hidden className="node opacity-50 transition-opacity group-hover/cat:opacity-100" />
                                        {category.name}
                                      </span>
                                      <ArrowUpRight aria-hidden className="size-4 -translate-x-1 opacity-0 transition-[opacity,translate] group-hover/cat:translate-x-0 group-hover/cat:opacity-100 rtl:-scale-x-100" />
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div className="on-dark surface-night flex flex-col p-6">
                              <p className="text-[0.8125rem] font-semibold text-white/60">{t.nav.more}</p>
                              <ul className="mt-2 flex-1">
                                {secondaryNav.map((link) => (
                                  <li key={link.href}>
                                    <Link href={link.href} onClick={closeAll} className="block py-2 font-semibold text-white/90 transition-colors hover:text-azure-bright">
                                      {link.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                              <ButtonLink href="/programs" variant="light" arrow onClick={closeAll} className="mt-5 w-full justify-between">
                                {t.nav.allPrograms}
                              </ButtonLink>
                            </div>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            {/* Dropped on the very narrowest phones, where the menu still offers it. */}
            <span className="hidden min-[22rem]:block">
              <ButtonLink href={primaryCta.href} className="max-sm:min-h-11 max-sm:px-3.5 max-sm:text-[0.875rem]" onClick={closeAll}>
                {primaryCta.label}
              </ButtonLink>
            </span>
            <button
              type="button"
              className="flex size-12 items-center justify-center rounded-full bg-ink text-white nav:hidden"
              aria-label={t.nav.openMenu}
              aria-haspopup="dialog"
              onClick={() => menuRef.current?.showModal()}
            >
              <Menu aria-hidden className="size-5" />
            </button>
          </div>
        </div>
      </motion.div>

      <dialog
        ref={menuRef}
        aria-label={t.nav.openMenu}
        className="menu on-dark surface-night fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto text-white nav:hidden"
      >
        <div className="shell flex min-h-full flex-col pb-8 pt-3">
          <div className="flex h-16 flex-none items-center justify-between ps-2">
            <Link href="/" onClick={closeAll} aria-label={`${t.nav.home}: Skills Hub Academy`}>
              <Logo tone="white" className="h-10" />
            </Link>
            <button
              type="button"
              className="flex size-12 items-center justify-center rounded-full bg-white text-ink"
              aria-label={t.nav.closeMenu}
              onClick={() => menuRef.current?.close()}
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>

          <nav aria-label="Main" className="mt-8 flex-1">
            <ul>
              {mainNav.map((item, index) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href} className="menu-item border-b border-white/10" style={{ "--i": index } as CSSProperties}>
                    <Link
                      href={item.href}
                      onClick={closeAll}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-16 items-center justify-between gap-4 font-display text-[1.75rem] font-semibold tracking-[-0.02em]",
                        active ? "text-azure-bright" : "text-white",
                      )}
                    >
                      {item.label}
                      <ArrowUpRight aria-hidden className={cn("size-6 rtl:-scale-x-100", active ? "opacity-100" : "opacity-30")} />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <ul className="menu-item mt-6 flex flex-wrap gap-2" style={{ "--i": mainNav.length } as CSSProperties}>
              {secondaryNav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeAll}
                    className="flex min-h-11 items-center rounded-full border border-white/20 px-4 text-[0.9375rem] font-semibold text-white/85"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="menu-item mt-8 grid gap-3" style={{ "--i": mainNav.length + 1 } as CSSProperties}>
            <ButtonLink href="/booking" size="lg" arrow className="justify-between" onClick={closeAll}>
              {t.actions.bookPlace}
            </ButtonLink>
            <ButtonLink href="/contact" size="lg" variant="outline-light" onClick={closeAll}>
              {t.actions.speakToAdvisor}
            </ButtonLink>
          </div>
        </div>
      </dialog>
    </header>
  );
}
