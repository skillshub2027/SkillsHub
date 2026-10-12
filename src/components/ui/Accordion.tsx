import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface AccordionItemProps {
  title: ReactNode;
  /** Right-aligned fact shown beside the title, e.g. module hours. */
  meta?: ReactNode;
  children: ReactNode;
  /** Items sharing a group name close each other. */
  group?: string;
  defaultOpen?: boolean;
  tone?: "light" | "dark";
}

/**
 * Built on the native <details> element, so it is keyboard- and
 * screen-reader-accessible without JavaScript. The open/close animation is a
 * CSS enhancement defined in globals.css.
 */
export function AccordionItem({ title, meta, children, group, defaultOpen, tone = "light" }: AccordionItemProps) {
  const dark = tone === "dark";
  return (
    <details
      name={group}
      open={defaultOpen}
      className={cn(
        "acc group rounded-2xl border transition-[border-color,box-shadow,background-color] duration-300",
        dark
          ? "border-white/12 bg-white/5 open:bg-white/8"
          : "border-line bg-white open:border-azure/30 open:shadow-[var(--shadow-card)] hover:border-azure/30",
      )}
    >
      <summary className="flex min-h-16 items-center gap-4 rounded-2xl px-5 py-4 md:px-6">
        <span className="t-h4 flex-1">{title}</span>
        {meta ? (
          <span className={cn("rounded-full px-2.5 py-1 text-[0.8125rem] font-semibold", dark ? "bg-white/10 text-white/80" : "bg-chalk text-mute")}>
            {meta}
          </span>
        ) : null}
        <span
          aria-hidden
          className={cn(
            "acc-icon flex size-9 flex-none items-center justify-center rounded-full",
            dark ? "bg-white/10 text-white" : "bg-sky text-azure-deep",
          )}
        >
          <Plus className="size-[1.125rem]" />
        </span>
      </summary>
      <div className={cn("max-w-[70ch] px-5 pb-6 md:px-6", dark ? "text-white/80" : "text-charcoal")}>{children}</div>
    </details>
  );
}
