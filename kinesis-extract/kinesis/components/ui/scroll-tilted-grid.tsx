"use client";

import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
  useMotionValue,
  useAnimationFrame,
  useReducedMotion,
  cubicBezier,
  type MotionValue,
} from "motion/react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from "react";

/**
 * Default `images` for {@link ScrollTiltedGrid}.
 *
 * Stable Unsplash editorial portraits (each verified to resolve) so the demo
 * never shows broken tiles. Swap these for your own assets in production —
 * e.g. point at files you drop in `/public/MoV`:
 *
 *   <ScrollTiltedGrid loop autoScroll images={[
 *     "/MoV/01.jpg", "/MoV/02.jpg", ...
 *   ]} />
 *
 * (Background images are CSS-loaded, so no next/image domain config needed.)
 */
export const DEFAULT_GRID_IMAGES: readonly string[] = [
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=800&q=80&auto=format&fit=crop",
];

const easeIntoFocus = cubicBezier(0.22, 1, 0.36, 1);
const easeOutOfFocus = cubicBezier(0, 0, 0.58, 1);
const focusEase: [typeof easeIntoFocus, typeof easeOutOfFocus] = [
  easeIntoFocus,
  easeOutOfFocus,
];

export type MaxWidthToken =
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "2xl"
  | "3xl"
  | "none";

export type GapToken = 4 | 6 | 8 | 10 | 12 | 14;

const MAX_WIDTH_CLASS: Record<MaxWidthToken, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "3xl": "max-w-3xl",
  none: "",
};

const GAP_CLASS: Record<GapToken, string> = {
  4: "gap-4",
  6: "gap-6",
  8: "gap-8",
  10: "gap-10",
  12: "gap-12",
  14: "gap-14",
};

const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

type Side = "L" | "R";

type TileConfig = {
  aspectRatio: string;
  perspective: number;
  maxTilt: number;
  maxBlur: number;
  rounded: string;
};

function Tile({
  src,
  side,
  config,
  /** "auto" sources progress from the autoplay loop; "manual" from viewport scroll. */
  mode = "manual",
  /** The autoplay window the tile travels through (auto mode only). */
  viewportRef,
}: {
  src: string;
  side: Side;
  config: TileConfig;
  mode?: "auto" | "manual";
  viewportRef?: RefObject<HTMLElement | null>;
}) {
  const ref = useRef<HTMLElement>(null);

  // Manual progress: tied to viewport scroll (the original behavior).
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Auto progress: driven by the parent's continuous translate (set each frame).
  const autoP = useMotionValue(0);

  const reduce = useReducedMotion();
  const sign = side === "L" ? -1 : 1;
  const { aspectRatio, perspective, maxTilt, maxBlur, rounded } = config;

  // In auto mode, recompute the tile's progress through the autoplay window
  // every frame from its live position. Reading the real rect means manual
  // page scroll is folded in for free — we never fight the user.
  useAnimationFrame(() => {
    if (mode !== "auto" || reduce) return;
    const el = ref.current;
    const stage = viewportRef?.current;
    if (!el || !stage) return;
    const r = el.getBoundingClientRect();
    const s = stage.getBoundingClientRect();
    const vh = s.height;
    const top = r.top - s.top; // tile top relative to the window
    // Matches useScroll offset ["start end","end start"]:
    // 0 = entering at the bottom, 0.5 = centered, 1 = exited at the top.
    autoP.set(clamp01((vh - top) / (vh + r.height)));
  });

  const p: MotionValue<number> = mode === "auto" ? autoP : scrollYProgress;

  const blur     = useTransform(p, [0, 0.5, 1], [maxBlur, 0, maxBlur], { ease: focusEase });
  const bright   = useTransform(p, [0, 0.5, 1], [0, 1, 0],             { ease: focusEase });
  const contrast = useTransform(p, [0, 0.5, 1], [4, 1, 4],             { ease: focusEase });

  const ty = useTransform(p, [0, 0.5, 1], ["100%", "0%", "-100%"], { ease: focusEase });
  const tz = useTransform(p, [0, 0.5, 1], [300, 0, 300],           { ease: focusEase });
  const rx = useTransform(p, [0, 0.5, 1], [maxTilt, 0, -maxTilt],  { ease: focusEase });

  const tx = useTransform(p, [0, 0.5, 1],
    [`${sign * 40}%`, "0%", `${sign * 40}%`], { ease: focusEase });
  const rot = useTransform(p, [0, 0.5, 1], [-sign * 5, 0, sign * 5],   { ease: focusEase });
  const sk  = useTransform(p, [0, 0.5, 1], [sign * 20, 0, -sign * 20], { ease: focusEase });

  const innerSY = useTransform(p, [0, 0.5, 1], [1.8, 1, 1.8], { ease: focusEase });

  const filter = useMotionTemplate`blur(${blur}px) brightness(${bright}) contrast(${contrast})`;

  if (reduce) {
    return (
      <figure ref={ref} className="relative z-10 m-0">
        <div
          className="relative w-full overflow-hidden"
          style={{ aspectRatio, borderRadius: rounded }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url("${src}")` }}
          />
        </div>
      </figure>
    );
  }

  return (
    <motion.figure
      ref={ref}
      className="relative z-10 m-0"
      style={{ perspective, willChange: "transform" }}
    >
      <motion.div
        className="relative w-full overflow-hidden will-change-[filter,transform]"
        style={{
          aspectRatio,
          borderRadius: rounded,
          filter,
          x: tx,
          y: ty,
          z: tz,
          rotate: rot,
          rotateX: rx,
          skewX: sk,
        }}
      >
        <motion.div
          className="absolute inset-0 bg-cover bg-center will-change-transform"
          style={{
            backgroundImage: `url("${src}")`,
            scaleY: innerSY,
            backfaceVisibility: "hidden",
          }}
        />
      </motion.div>
    </motion.figure>
  );
}

export type ScrollTiltedGridProps = {
  /** Image URLs to render. Falls back to {@link DEFAULT_GRID_IMAGES}. */
  images?: readonly string[];
  /**
   * Cycle the source list so the grid is perceptually infinite. With
   * `autoScroll` this is what makes the loop seamless; with manual scroll it
   * appends more pairs via an IntersectionObserver. Default `false`.
   */
  loop?: boolean;
  /**
   * Continuously translate the grid upward on its own — images rise → focus →
   * tilt away with no user input. Honors `prefers-reduced-motion` (pauses).
   * Default `false`.
   */
  autoScroll?: boolean;
  /**
   * Autoplay speed in pixels/second (auto mode only). Default `60`, which paces
   * one full cycle at roughly the 30–40s "marquee" window in DESIGN.md.
   */
  speed?: number;
  /** Initial number of cycles to render when `loop` is on. Default `3`. */
  initialCycles?: number;
  /** CSS `aspect-ratio` value for each tile, e.g. `"3/4"`, `"2/3"`. Default `"3/4"`. */
  aspectRatio?: string;
  /** Tailwind `max-w-*` token controlling the column width. Default `"lg"`. */
  maxWidth?: MaxWidthToken;
  /** Tailwind `gap-*` token between tiles. Default `10`. */
  gap?: GapToken;
  /** CSS `perspective` in pixels applied to each tile. Default `900`. */
  perspective?: number;
  /**
   * Maximum `rotateX` tilt magnitude (in degrees) at the entry and exit poses.
   * Symmetric — entry tilts forward `+maxTilt`, exit tilts back `-maxTilt`.
   * Default `70`.
   */
  maxTilt?: number;
  /** Maximum blur (px) at the entry and exit poses. Default `8`. */
  maxBlur?: number;
  /**
   * CSS `border-radius` for the tile clipping mask. Accepts any CSS length value
   * (`"0.375rem"`, `"12px"`, `"1rem"`). Default `"0.375rem"` (Tailwind `rounded-md`).
   */
  rounded?: string;
  /** Additional className applied to the outer `<section>`. */
  className?: string;
};

/**
 * Editorial scroll-tilted image grid. Pairs of images rise from below tipped
 * forward, settle into a clean focus, then tilt back over the top edge as they
 * exit.
 *
 * Two drive modes:
 *  - **manual** (default): tiles animate as the user scrolls them through the
 *    viewport; `loop` appends pairs via an IntersectionObserver.
 *  - **autoScroll**: the grid lives inside a fixed window and a rAF loop
 *    translates the track upward forever, so the effect plays with no input.
 *    `loop` makes the cycle wrap seamlessly. `prefers-reduced-motion` pauses
 *    the autoplay and falls back to the static, scrollable grid.
 */
export function ScrollTiltedGrid({
  images = DEFAULT_GRID_IMAGES,
  loop = false,
  autoScroll = false,
  speed = 60,
  initialCycles = 3,
  aspectRatio = "3/4",
  maxWidth = "lg",
  gap = 10,
  perspective = 900,
  maxTilt = 70,
  maxBlur = 8,
  rounded = "0.375rem",
  className,
}: ScrollTiltedGridProps = {}) {
  const reduce = useReducedMotion();
  // Autoplay only runs when explicitly enabled AND motion is allowed.
  const playing = autoScroll && !reduce;

  // Auto mode needs repeated content to wrap; ensure at least 2 cycles.
  const cyclic = loop || autoScroll;
  const baseCycles = autoScroll ? Math.max(initialCycles, 2) : initialCycles;
  const [cycles, setCycles] = useState(cyclic ? baseCycles : 1);

  const stageRef = useRef<HTMLDivElement>(null); // the fixed autoplay window
  const trackRef = useRef<HTMLDivElement>(null); // the translated grid
  const sentinelRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const cycleHRef = useRef(0);

  // Manual infinite scroll: append pairs as the sentinel nears (manual mode only).
  useEffect(() => {
    if (!loop || playing) return;
    const el = sentinelRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setCycles((c) => c + 2);
        }
      },
      { rootMargin: "1500px 0px 1500px 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [loop, playing]);

  const items = useMemo(
    () =>
      cyclic
        ? Array.from({ length: cycles }, () => images).flat()
        : [...images],
    [cyclic, cycles, images],
  );

  // Measure exactly one cycle's height (distance between the first tile of
  // cycle 0 and cycle 1) so the wrap is pixel-perfect regardless of gaps.
  useEffect(() => {
    if (!playing) return;
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const kids = track.children;
      const first = kids[0] as HTMLElement | undefined;
      const next = kids[images.length] as HTMLElement | undefined;
      if (first && next) cycleHRef.current = next.offsetTop - first.offsetTop;
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [playing, items.length, images.length, gap, maxWidth, aspectRatio]);

  // The autoplay loop: advance the track upward, wrapping by one cycle.
  useAnimationFrame((_t, delta) => {
    if (!playing) return;
    const cycleH = cycleHRef.current;
    const track = trackRef.current;
    if (!cycleH || !track) return;
    offsetRef.current = (offsetRef.current + (speed * delta) / 1000) % cycleH;
    track.style.transform = `translate3d(0, ${-offsetRef.current}px, 0)`;
  });

  const config = useMemo<TileConfig>(
    () => ({ aspectRatio, perspective, maxTilt, maxBlur, rounded }),
    [aspectRatio, perspective, maxTilt, maxBlur, rounded],
  );

  const gridBase = [
    "mx-auto grid w-full grid-cols-2 px-6",
    MAX_WIDTH_CLASS[maxWidth],
    GAP_CLASS[gap],
  ];

  const tiles = items.map((src, i) => (
    <Tile
      key={`${i}-${src}`}
      src={src}
      side={i % 2 === 0 ? "L" : "R"}
      config={config}
      mode={playing ? "auto" : "manual"}
      viewportRef={stageRef}
    />
  ));

  // ── Autoplay: a self-contained window the track scrolls through forever ──
  if (playing) {
    const fade = "#0e0e10"; // DESIGN.md `bg` token — edge fade, not a new accent
    return (
      <section
        ref={stageRef}
        className={["relative w-full h-[100svh] overflow-hidden", className]
          .filter(Boolean)
          .join(" ")}
        aria-label="Auto-scrolling image grid"
      >
        <div
          ref={trackRef}
          className={[...gridBase, "py-[12vh] will-change-transform"]
            .join(" ")}
        >
          {tiles}
        </div>
        {/* Soft top/bottom fades so tiles dissolve into the canvas, not a hard clip. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[18vh] z-20"
          style={{ background: `linear-gradient(to bottom, ${fade}, transparent)` }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[18vh] z-20"
          style={{ background: `linear-gradient(to top, ${fade}, transparent)` }}
        />
      </section>
    );
  }

  // ── Manual / reduced-motion: the original flowing, scroll-driven grid ──
  return (
    <section
      className={["relative w-full", className].filter(Boolean).join(" ")}
    >
      <div className={[...gridBase, "mt-[20vh] mb-[10vh] py-[20vh]"].join(" ")}>
        {tiles}
      </div>
      {loop ? (
        <div ref={sentinelRef} aria-hidden className="h-px w-full" />
      ) : null}
    </section>
  );
}
