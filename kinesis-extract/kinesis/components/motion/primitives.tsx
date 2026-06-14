"use client";

import { motion, useInView, useScroll, useTransform } from "motion/react";
import { ReactNode, useRef } from "react";

/* ---------------------------------------------------------------------------
 * The whole point of this file: build animation logic ONCE, reuse forever.
 * Every future site/product composes these instead of re-writing variants.
 * ------------------------------------------------------------------------- */

const EASE = [0.16, 1, 0.3, 1] as const; // expo-out, the "expensive" easing

// Fade + rise on scroll-into-view. The workhorse.
export function FadeIn({
  children,
  delay = 0,
  y = 24,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

// Parent that staggers its FadeIn-style children. Wrap a grid/list.
export function Stagger({
  children,
  gap = 0.08,
}: {
  children: ReactNode;
  gap?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: gap } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children }: { children: ReactNode }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 28 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  );
}

// Masked text reveal — words slide up from behind a clip. Kinetic-type look.
export function TextReveal({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <Stagger gap={0.06}>
      <span className="inline-flex flex-wrap">
        {words.map((word, i) => (
          <span key={i} className="overflow-hidden inline-flex mr-[0.25em]">
            <motion.span
              variants={{
                hidden: { y: "110%" },
                show: { y: 0, transition: { duration: 0.7, ease: EASE } },
              }}
              className="inline-block"
            >
              {word}
            </motion.span>
          </span>
        ))}
      </span>
    </Stagger>
  );
}

// Magnetic button — pulls toward the cursor. Pure micro-interaction polish.
export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      }}
      onMouseLeave={() => {
        if (ref.current) ref.current.style.transform = "translate(0,0)";
      }}
      style={{ transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1)" }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}

// Parallax — element drifts as you scroll past it. Use sparingly.
export function Parallax({
  children,
  speed = 0.3,
}: {
  children: ReactNode;
  speed?: number;
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [speed * 100, speed * -100]);
  return (
    <motion.div ref={ref} style={{ y }}>
      {children}
    </motion.div>
  );
}
