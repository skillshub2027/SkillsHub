"use client";

import { motion, useReducedMotion } from "motion/react";

// One colour per block, cycling. Amber takes dark text so it stays readable.
const colors = [
  { bg: "#ffb020", text: "#0b1526" },
  { bg: "#0e77ea", text: "#ffffff" },
  { bg: "#0e9f72", text: "#ffffff" },
  { bg: "#f25c4d", text: "#ffffff" },
  { bg: "#7257f5", text: "#ffffff" },
];

// How far each block is nudged sideways, so the stack looks hand-built.
const indents = [0, 6, 6, 14, 6];

/**
 * A stack of block-coding blocks that snap into place one after another,
 * then sway gently, beside a robot that blinks. Decorative: the lines are
 * examples of what a first program looks like, not content to be read aloud.
 */
export function KidsBlocks({ lines }: { lines: string[] }) {
  const reduced = useReducedMotion();
  const blocks = lines.slice(0, 6);

  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[32rem] pb-6 lg:max-w-none">
      <div className="absolute inset-[10%] rounded-full bg-azure/35 blur-[90px]" />

      <div className="relative flex items-end gap-5">
        <ul className="min-w-0 flex-1 space-y-3">
          {blocks.map((line, index) => {
            const color = colors[index % colors.length]!;
            return (
              <motion.li
                key={`${line}-${index}`}
                initial={reduced ? false : { opacity: 0, x: -60, rotate: -6 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                transition={{ type: "spring", stiffness: 190, damping: 16, delay: 0.5 + index * 0.16 }}
                style={{ marginInlineStart: `${indents[index % indents.length]}%` }}
              >
                <motion.div
                  animate={reduced ? undefined : { y: [0, -5, 0] }}
                  transition={{ duration: 4 + index * 0.4, repeat: Infinity, ease: "easeInOut", delay: index * 0.35 }}
                  className="relative flex h-14 w-fit max-w-full items-center gap-3 rounded-2xl pe-6 ps-3.5 font-display text-[clamp(0.95rem,1.5vw,1.2rem)] font-semibold shadow-[0_10px_0_-2px_rgba(0,0,0,0.28)] sm:h-16"
                  style={{ backgroundColor: color.bg, color: color.text }}
                >
                  {/* The notch that lets blocks click together. */}
                  <span className="absolute -top-2 start-6 h-3 w-10 rounded-t-md" style={{ backgroundColor: color.bg }} />
                  <span className="size-6 flex-none rounded-full bg-white/90" />
                  <span className="truncate">{line}</span>
                </motion.div>
              </motion.li>
            );
          })}
        </ul>

        {/* The robot */}
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.6, rotate: 12 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 160, damping: 12, delay: 1.4 }}
          className="hidden flex-none sm:block"
        >
          <motion.div
            animate={reduced ? undefined : { y: [0, -10, 0], rotate: [0, -3, 0, 3, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <span className="absolute -top-9 start-1/2 h-9 w-2.5 -translate-x-1/2 rounded-full bg-white" />
            <span className="absolute -top-14 start-1/2 size-7 -translate-x-1/2 rounded-full bg-[#ffb020]" />
            <div className="flex size-36 flex-col items-center justify-center gap-4 rounded-[2.25rem] bg-white shadow-[0_14px_0_-2px_rgba(0,0,0,0.28)] lg:size-44">
              <div className="flex gap-6">
                {[0, 1].map((eye) => (
                  <motion.span
                    key={eye}
                    className="h-9 w-7 rounded-xl bg-night lg:h-11 lg:w-8"
                    animate={reduced ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
                    transition={{ duration: 4, repeat: Infinity, times: [0, 0.46, 0.5, 0.54, 1] }}
                  />
                ))}
              </div>
              <span className="h-4 w-16 rounded-b-full border-b-[6px] border-azure" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
