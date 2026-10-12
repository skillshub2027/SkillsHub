"use client";

/**
 * The site's motion vocabulary. Every animated behaviour lives here so it
 * stays consistent, and so each one can honour "prefer reduced motion":
 * with that preference set, these components render their content still.
 */
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useSyncExternalStore, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

// ── Reveal on scroll ────────────────────────────────────────────────────────

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Direction the block travels in from. */
  from?: "below" | "left" | "right" | "scale";
}

const origins = {
  below: { opacity: 0, y: 36 },
  left: { opacity: 0, x: -44 },
  right: { opacity: 0, x: 44 },
  scale: { opacity: 0, scale: 0.94 },
};

export function Reveal({ children, className, delay = 0, from = "below" }: RevealProps) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={origins[from]}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** A group whose children arrive one after another. Pair with <StaggerItem>. Pass `list` for a <ul>/<li> pair. */
const groupVariants = (gap: number) => ({ hidden: {}, shown: { transition: { staggerChildren: gap } } });
const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};
const groupView = { once: true, margin: "0px 0px -8% 0px" } as const;

export function Stagger({
  children,
  className,
  gap = 0.09,
  list,
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
  list?: boolean;
}) {
  const reduced = useReducedMotion();
  if (reduced) return list ? <ul className={className}>{children}</ul> : <div className={className}>{children}</div>;
  const props = { className, initial: "hidden", whileInView: "shown", viewport: groupView, variants: groupVariants(gap) };
  return list ? <motion.ul {...props}>{children}</motion.ul> : <motion.div {...props}>{children}</motion.div>;
}

export function StaggerItem({ children, className, list }: { children: ReactNode; className?: string; list?: boolean }) {
  const reduced = useReducedMotion();
  if (reduced) return list ? <li className={className}>{children}</li> : <div className={className}>{children}</div>;
  return list ? (
    <motion.li className={className} variants={itemVariants}>
      {children}
    </motion.li>
  ) : (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  );
}

// ── Headline: words rise out of a mask ──────────────────────────────────────

export function WordsReveal({
  text,
  className,
  delay = 0,
  onView,
  wordClassName,
}: {
  text: string;
  className?: string;
  /** Applied to each word, e.g. gradient lettering (which cannot be inherited through a transform). */
  wordClassName?: string;
  delay?: number;
  /** Wait until scrolled into view instead of animating on load. */
  onView?: boolean;
}) {
  const reduced = useReducedMotion();
  const words = text.split(" ");
  if (reduced) return <span className={cn(className, wordClassName)}>{text}</span>;
  const trigger = onView
    ? { whileInView: "shown" as const, viewport: { once: true, margin: "0px 0px -10% 0px" } }
    : { animate: "shown" as const };
  return (
    <motion.span
      className={className}
      aria-label={text}
      initial="hidden"
      {...trigger}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className={cn("inline-block", wordClassName)}
            variants={{
              hidden: { y: "110%", rotate: 4 },
              shown: { y: 0, rotate: 0, transition: { duration: 0.95, ease: EASE } },
            }}
          >
            {word}
            {index < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

// ── Paragraph that lights up word by word as you scroll through it ──────────

function ScrollWord({ progress, range, children }: { progress: MotionValue<number>; range: [number, number]; children: string }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  if (reduced) return <p className={className}>{text}</p>;
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((word, index) => (
        <ScrollWord key={`${word}-${index}`} progress={scrollYProgress} range={[index / words.length, (index + 1) / words.length]}>
          {word}
        </ScrollWord>
      ))}
    </p>
  );
}

// ── Parallax: drift against the scroll ──────────────────────────────────────

export function Parallax({
  children,
  className,
  distance = 60,
}: {
  children: ReactNode;
  className?: string;
  /** Pixels of travel across the viewport. Negative moves with the scroll. */
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useSpring(useTransform(scrollYProgress, [0, 1], [distance, -distance]), { stiffness: 120, damping: 28, mass: 0.4 });
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div ref={ref} className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}

// ── Magnetic: the element leans toward the pointer ──────────────────────────

export function Magnetic({ children, className, strength = 0.28 }: { children: ReactNode; className?: string; strength?: number }) {
  const reduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
  if (reduced) return <span className={cn("inline-block", className)}>{children}</span>;
  const onMove = (event: MouseEvent<HTMLSpanElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (box.left + box.width / 2)) * strength);
    y.set((event.clientY - (box.top + box.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.span className={cn("inline-block", className)} style={{ x, y }} onMouseMove={onMove} onMouseLeave={reset}>
      {children}
    </motion.span>
  );
}

// ── Spotlight: a soft light follows the pointer across a card ───────────────

export function Spotlight({
  children,
  className,
  color = "rgba(90, 174, 255, 0.22)",
  style,
}: {
  children: ReactNode;
  className?: string;
  color?: string;
  style?: CSSProperties;
}) {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const background = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, ${color}, transparent 70%)`;
  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - box.left);
    y.set(event.clientY - box.top);
  };
  return (
    <div className={cn("group/spot relative overflow-hidden", className)} style={style} onMouseMove={onMove}>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{ background }}
      />
      {children}
    </div>
  );
}

// ── Tilt: a card that turns slightly toward the pointer ─────────────────────

export function Tilt({ children, className, max = 7 }: { children: ReactNode; className?: string; max?: number }) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 160, damping: 18 });
  const rotateY = useSpring(0, { stiffness: 160, damping: 18 });
  if (reduced) return <div className={className}>{children}</div>;
  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    rotateY.set(((event.clientX - box.left) / box.width - 0.5) * 2 * max);
    rotateX.set(-((event.clientY - box.top) / box.height - 0.5) * 2 * max);
  };
  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };
  return (
    <div className={className} style={{ perspective: 1200 }} onMouseMove={onMove} onMouseLeave={reset}>
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>{children}</motion.div>
    </div>
  );
}

// ── Counter: a number that counts up when it comes into view ────────────────

export function Counter({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || reduced) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: EASE,
      onUpdate: (latest) => {
        node.textContent = String(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [inView, reduced, value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}

// ── Reading progress, along the top edge ────────────────────────────────────

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-azure via-azure-bright to-azure rtl:origin-right"
      style={{ scaleX }}
    />
  );
}

// ── Stacking card: sticks, then recedes as the next one arrives ─────────────

export function StackCard({
  children,
  className,
  index,
  total,
}: {
  children: ReactNode;
  className?: string;
  index: number;
  total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const isLast = index === total - 1;
  const scale = useTransform(scrollYProgress, [0, 1], [1, isLast ? 1 : 0.92]);
  const opacity = useTransform(scrollYProgress, [0.5, 1], [1, isLast ? 1 : 0.55]);

  return (
    <div ref={ref} className="lg:sticky" style={{ top: `calc(6.5rem + ${index * 1.25}rem)` }}>
      <motion.div className={className} style={reduced ? undefined : { scale, opacity, transformOrigin: "top center" }}>
        {children}
      </motion.div>
    </div>
  );
}

// ── Hero scene: the collage drifts apart as the page scrolls away ───────────

const WIDE = "(min-width: 64rem)";
const subscribeWide = (onChange: () => void) => {
  const query = window.matchMedia(WIDE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
/** True on desktop-width screens; false on the server and on phones. */
function useIsWide() {
  return useSyncExternalStore(subscribeWide, () => window.matchMedia(WIDE).matches, () => false);
}

export function ScrollDrift({
  children,
  className,
  y = -80,
  rotate = 0,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  rotate?: number;
}) {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const moveY = useSpring(useTransform(scrollY, [0, 700], [0, y]), { stiffness: 120, damping: 26, mass: 0.4 });
  const turn = useTransform(scrollY, [0, 700], [0, rotate]);
  // On phones the collage sits below the text, where drifting would push it into the content above.
  const wide = useIsWide();
  if (reduced || !wide) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} style={{ y: moveY, rotate: turn }}>
      {children}
    </motion.div>
  );
}
