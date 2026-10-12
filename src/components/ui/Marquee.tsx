import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface MarqueeProps {
  children: ReactNode;
  className?: string;
  /** Seconds for one full loop. */
  duration?: number;
  reverse?: boolean;
}

/**
 * An endless horizontal ribbon. The content is rendered twice and the track
 * slides by half its width; the copy is hidden from assistive technology.
 * It pauses while hovered and stands still under reduced motion.
 */
export function Marquee({ children, className, duration = 40, reverse }: MarqueeProps) {
  return (
    <div className={cn("marquee overflow-hidden", className)}>
      <div
        className="marquee-track flex w-max animate-marquee motion-reduce:animate-none"
        style={{ "--marquee-duration": `${duration}s`, animationDirection: reverse ? "reverse" : undefined } as CSSProperties}
      >
        <div className="flex flex-none items-center">{children}</div>
        <div className="flex flex-none items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
