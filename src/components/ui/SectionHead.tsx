import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { WordsReveal } from "./motion";
import { Eyebrow } from "./Tag";

interface SectionHeadProps {
  title: string;
  /** Short label above the title. */
  eyebrow?: string;
  lead?: string;
  /** A link or button aligned with the heading on wide screens. */
  action?: ReactNode;
  tone?: "light" | "dark";
  align?: "start" | "center";
  className?: string;
  id?: string;
}

/** Eyebrow, animated heading, lead and optional action for a section. */
export function SectionHead({ title, eyebrow, lead, action, tone = "light", align = "start", className, id }: SectionHeadProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-7",
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between md:gap-12",
        className,
      )}
    >
      <div className={cn("max-w-3xl", centered && "flex flex-col items-center")}>
        {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
        <h2 id={id} className={cn("t-h2", eyebrow && "mt-5")}>
          <WordsReveal text={title} onView />
        </h2>
        {lead ? (
          <p className={cn("t-lead mt-5 max-w-[54ch]", tone === "light" ? "text-charcoal" : "text-white/75")}>{lead}</p>
        ) : null}
      </div>
      {action ? <div className="flex-none">{action}</div> : null}
    </div>
  );
}
