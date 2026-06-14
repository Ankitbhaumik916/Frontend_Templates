# DESIGN.md — Kinesis

Your single source of design truth. Every project that starts from this template
inherits these tokens and rules. Consistency *is* the premium look — not secret
components. Edit the tokens, keep the discipline.

---

## 1. Tokens

### Color
| Token   | Hex       | Use                                            |
|---------|-----------|------------------------------------------------|
| `bg`    | `#0e0e10` | Near-black canvas. Default background.         |
| `fg`    | `#f5f3ee` | Warm off-white. Body + headings.               |
| `accent`| `#6366f1` | Indigo. The ONE bold thing. Buttons, hovers.   |
| `muted` | `#1a1a1e` | Card surfaces, dividers.                       |

Rule: one accent only. If you find yourself adding a second accent color,
you're decorating, not designing. Remove it.

### Type
- **Display:** serif (swap `--font-display` for a real face — try Fraunces,
  Editorial New, or PP Neue Montreal). Used large, with restraint.
- **Sans:** Inter / system. Body + UI + labels.
- **Scale:** 0.875 / 1 / 1.25 / 1.5 / 2 / 3 / 4.5 / 6rem. Pick from this; don't freestyle.
- **Tracking:** uppercase labels get `0.3em`. Display gets tight (`-0.02em`).

### Motion
- **Signature easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out). The "expensive" curve.
- **Durations:** micro-interaction 0.4s · reveal 0.7–0.8s · marquee 30–40s.
- **Stagger gap:** 0.06–0.1s between siblings.
- **Reduced motion:** always honored (handled in globals.css + SmoothScroll).

---

## 2. Motion primitives (compose, don't rebuild)

Located in `components/motion/primitives.tsx`:

- `<FadeIn>` — fade + rise on scroll-in. The workhorse.
- `<Stagger>` + `<StaggerItem>` — sequenced reveals for grids/lists.
- `<TextReveal>` — masked word-by-word kinetic type (the qiaooli.com headline look).
- `<Magnetic>` — cursor-pull micro-interaction for buttons.
- `<Parallax>` — scroll-linked drift. Use sparingly — one moment per page.

Plus `<Marquee>` in `components/sections/` for the infinite bidirectional scroller.

---

## 3. The two-tier 3D strategy

**Tier 1 — Framer-level (fast, do this first).**
Embed a Spline scene as your hero. Design the 3D in spline.design (free tier),
export, drop `<Spline scene="https://..." />` where `<ShaderScene/>` currently sits
in `app/page.tsx`. No shader code. This is how qiaooli.com does its hero.

**Tier 2 — Armory-level (the deep end).**
Raw R3F + GLSL. `components/three/ShaderScene.tsx` is a working example: a
noise-displaced icosahedron with a custom vertex/fragment shader. Change the GLSL
to change everything. Add `@react-three/postprocessing` (Bloom, ChromaticAberration,
Noise) for the "expensive" sheen.

---

## 4. Learning path (efficient order)

1. **Lenis + Motion scroll** (`useScroll`/`useTransform`) — highest ROI. Master first.
2. **Spline embeds** — real WebGL hero in an afternoon, zero shaders.
3. **R3F + Drei** — when you need an object reacting to mouse/scroll beyond Spline.
4. **GLSL shaders** — last. The Book of Shaders (free) for fundamentals;
   Bruno Simon's Three.js Journey for the structured path.

Don't invert this order. People burn out starting at step 4.

---

## 5. Quality floor (non-negotiable, already wired)

- Responsive to mobile.
- Visible keyboard focus (`:focus-visible` → accent outline).
- `prefers-reduced-motion` respected globally.
- One accent, generous whitespace, motion only where it earns attention.

Chanel rule: before shipping, remove one effect. The page is usually better for it.
