"use client";

import { motion, useReducedMotion } from "framer-motion";

const HEIGHTS = [14, 26, 18, 32, 12, 24, 20, 30, 16];

export default function EqualizerBars({
  className = "",
  color = "var(--color-gold)",
}: {
  className?: string;
  color?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={`flex items-end gap-1 h-8 ${className}`} aria-hidden>
      {HEIGHTS.map((h, i) => (
        <motion.span
          key={i}
          className="w-1 rounded-sm"
          style={{ backgroundColor: color }}
          animate={
            reduceMotion
              ? { height: h }
              : { height: [h * 0.4, h, h * 0.5, h * 0.9, h * 0.3] }
          }
          transition={
            reduceMotion
              ? undefined
              : {
                  duration: 1.1 + (i % 3) * 0.15,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.06,
                }
          }
        />
      ))}
    </div>
  );
}
