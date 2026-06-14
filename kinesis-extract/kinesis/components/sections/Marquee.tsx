"use client";

import { motion } from "motion/react";

// Infinite marquee like the project-name scroller on qiaooli.com.
// Duplicate the content twice; translate -50% and loop. reverse flips direction.
export default function Marquee({
  items,
  reverse = false,
  speed = 30,
}: {
  items: string[];
  reverse?: boolean;
  speed?: number;
}) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden whitespace-nowrap py-2">
      <motion.div
        className="inline-flex gap-8"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: speed, ease: "linear", repeat: Infinity }}
      >
        {row.map((item, i) => (
          <span
            key={i}
            className="text-fg/40 text-2xl font-display tracking-tight uppercase"
          >
            {item} <span className="text-accent">✳</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
