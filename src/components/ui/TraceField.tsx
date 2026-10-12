import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/**
 * The circuit traces from the logo, grown into a backdrop: lines that turn at
 * the shield's 30° angle and end in ring nodes. Each trace draws itself once,
 * then carries a small pulse of light along its length.
 *
 * Pure SVG and CSS, so it costs no JavaScript. Purely decorative.
 */

interface Trace {
  d: string;
  /** Where the trace ends, for its node. */
  node: [number, number];
  delay: number;
  speed: number;
}

// Drawn on a 1200 × 700 canvas. 30° diagonals: for every 100 across, 58 down.
const layouts: Record<"hero" | "band" | "corner", Trace[]> = {
  // Text sits on the left, so traces keep to the right half and the outer edges.
  hero: [
    { d: "M1220 70 H1010 L910 128 H730", node: [722, 128], delay: 0.2, speed: 6 },
    { d: "M1220 300 H1130 L1050 346 H960", node: [952, 346], delay: 0.5, speed: 7.5 },
    { d: "M1220 520 H1090 L1010 566", node: [1003, 570], delay: 0.65, speed: 8 },
    { d: "M1220 660 H900 L800 602 H640", node: [632, 602], delay: 0.8, speed: 6.5 },
    { d: "M660 -20 V40 L720 75 H830", node: [838, 75], delay: 0.35, speed: 7 },
    { d: "M-20 36 H150 L210 71", node: [217, 75], delay: 0.95, speed: 9 },
    { d: "M-20 676 H210 L270 641", node: [277, 637], delay: 1.1, speed: 8.5 },
  ],
  band: [
    { d: "M1220 120 H1010 L910 178 H760", node: [752, 178], delay: 0.2, speed: 7 },
    { d: "M1220 420 H1100 L1020 466", node: [1013, 470], delay: 0.5, speed: 8 },
    { d: "M1220 640 H940 L840 582 H700", node: [692, 582], delay: 0.35, speed: 6.5 },
    { d: "M-20 668 H230 L290 633", node: [297, 629], delay: 0.7, speed: 7.5 },
  ],
  corner: [
    { d: "M1220 110 H1000 L900 168 H780", node: [772, 168], delay: 0.2, speed: 7 },
    { d: "M1220 350 H1110 L1030 396", node: [1023, 400], delay: 0.5, speed: 8 },
    { d: "M1220 600 H960 L860 542 H740", node: [732, 542], delay: 0.8, speed: 6.5 },
  ],
};

interface TraceFieldProps {
  layout?: keyof typeof layouts;
  className?: string;
  /** Line colour. Defaults to the bright azure used on dark surfaces. */
  color?: string;
}

export function TraceField({ layout = "hero", className, color = "#5aaeff" }: TraceFieldProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
    >
      {layouts[layout].map((trace, index) => (
        <g key={index}>
          <path
            className="trace-path"
            pathLength={1}
            d={trace.d}
            stroke={color}
            strokeOpacity={0.28}
            strokeWidth={2}
            style={{ "--delay": `${trace.delay}s` } as CSSProperties}
          />
          <path
            className="trace-signal"
            pathLength={1}
            d={trace.d}
            stroke="#ffffff"
            strokeOpacity={0.9}
            strokeWidth={2.5}
            strokeLinecap="round"
            style={{ "--delay": `${2.2 + trace.delay * 2}s`, "--speed": `${trace.speed}s` } as CSSProperties}
          />
          <circle
            className="trace-node"
            cx={trace.node[0]}
            cy={trace.node[1]}
            r={7}
            stroke={color}
            strokeOpacity={0.7}
            strokeWidth={3}
            style={{ "--delay": `${1.6 + trace.delay}s` } as CSSProperties}
          />
        </g>
      ))}
    </svg>
  );
}
