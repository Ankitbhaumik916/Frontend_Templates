# Kinesis — interactive frontend starter

Framer-level motion + WebGL, built entirely on free/open-source libraries.
Your reusable foundation: every future site (and product marketing pages) starts here.

## Stack (all free)
Next.js · Tailwind · Motion (Framer Motion) · Lenis · React Three Fiber · Drei · Spline

## Setup
```bash
npm install
npm run dev   # http://localhost:3000
```

## Structure
```
app/
  layout.tsx              # wraps app in SmoothScroll
  page.tsx                # demo composing every primitive
  globals.css             # tokens + reduced-motion + focus
components/
  SmoothScroll.tsx        # Lenis provider
  motion/primitives.tsx   # FadeIn, Stagger, TextReveal, Magnetic, Parallax
  sections/Marquee.tsx    # infinite bidirectional scroller
  three/ShaderScene.tsx   # R3F + custom GLSL (Tier-2 WebGL)
DESIGN.md                 # your token system + learning map  ← read this
```

## Extend with Claude Code
Point Claude Code at `DESIGN.md` first so it inherits your tokens, then ask for
new sections that compose the existing primitives. Good prompts:

- "Add an `<HorizontalScroll>` section that pins and scrolls cards sideways,
  using the EASE constant and Lenis from this repo."
- "Replace `<ShaderScene/>` in page.tsx with a Spline embed via
  @splinetool/react-spline, keeping the kinetic-type headline on top."
- "Add a custom cursor follower component and a page-load reveal sequence,
  matching the motion tokens in DESIGN.md."

Rule for Claude Code: compose existing primitives, derive every color/duration
from DESIGN.md, never introduce a second accent color.

## Two-tier 3D
- **Tier 1:** Spline embed in the hero (no shader code) — fastest path.
- **Tier 2:** R3F + GLSL in `ShaderScene.tsx` — the Armory-level deep end.

See `DESIGN.md` §3–4 for the full strategy and learning order.
