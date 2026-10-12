import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { t } from "@/i18n";

type Tone = "azure" | "charcoal" | "outline" | "white" | "demo" | "glass" | "sky";

const tones: Record<Tone, string> = {
  azure: "bg-azure-deep text-white",
  charcoal: "bg-ink text-white",
  outline: "border border-ink/15 bg-white text-ink",
  white: "bg-white text-ink",
  sky: "bg-sky text-azure-dark",
  glass: "border border-white/20 bg-white/10 text-white backdrop-blur-sm",
  demo: "border border-dashed border-ink/40 bg-white/95 text-charcoal",
};

export function Tag({ children, tone = "outline", className }: { children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <span className={cn("inline-flex h-7 items-center rounded-full px-3 text-[0.8125rem] font-semibold", tones[tone], className)}>
      {children}
    </span>
  );
}

/** Marks a sample entry. Rendered only for content flagged `demo: true`. */
export function DemoTag({ show, className }: { show?: boolean; className?: string }) {
  if (!show) return null;
  return (
    <Tag tone="demo" className={className}>
      {t.demo.tag}
    </Tag>
  );
}

/** Small label above a section heading, led by the logo's node. */
export function Eyebrow({ children, tone = "light", className }: { children: ReactNode; tone?: "light" | "dark"; className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full border py-1.5 pe-4 ps-3 text-[0.8125rem] font-semibold",
        tone === "light" ? "border-azure/20 bg-sky text-azure-dark" : "border-white/15 bg-white/8 text-white/90 backdrop-blur-sm",
        className,
      )}
    >
      <span className="relative flex size-2.5">
        <span className={cn("ping-soft absolute inset-0 rounded-full", tone === "light" ? "bg-azure" : "bg-azure-bright")} />
        <span className={cn("relative size-2.5 rounded-full", tone === "light" ? "bg-azure" : "bg-azure-bright")} />
      </span>
      {children}
    </p>
  );
}
