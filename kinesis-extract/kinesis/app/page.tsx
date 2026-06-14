"use client";

import {
  FadeIn,
  Stagger,
  StaggerItem,
  TextReveal,
  Magnetic,
  Parallax,
} from "@/components/motion/primitives";
import Marquee from "@/components/sections/Marquee";
import { ScrollTiltedGrid } from "@/components/ui/scroll-tilted-grid";

const work = [
  { title: "Signet", tag: "Forensic signature authentication" },
  { title: "Foray", tag: "Market expansion go / no-go" },
  { title: "Aperture", tag: "Document tamper detection" },
  { title: "Ledger", tag: "Counterparty due diligence" },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* ── HERO: auto-scrolling tilted grid behind kinetic type ───── */}
      <section className="relative h-screen flex flex-col justify-center px-8 md:px-16 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <ScrollTiltedGrid loop autoScroll />
          {/* Scrim keeps the headline legible over the moving portraits. */}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-br from-bg via-bg/60 to-bg/10"
          />
        </div>

        <p className="font-sans text-sm tracking-[0.3em] uppercase text-fg/50 mb-6">
          Interactive frontend system
        </p>
        <h1 className="font-display text-6xl md:text-8xl leading-[0.95] max-w-4xl">
          <TextReveal text="Build sites that move like they cost a fortune." />
        </h1>
        <div className="mt-10">
          <Magnetic>
            <a
              href="#work"
              className="inline-block bg-accent text-bg px-8 py-4 rounded-full font-sans font-medium"
            >
              See it scroll
            </a>
          </Magnetic>
        </div>

        <span className="absolute bottom-8 left-8 md:left-16 font-sans text-xs tracking-[0.3em] uppercase text-fg/40">
          Scroll
        </span>
      </section>

      {/* ── MARQUEE: bidirectional infinite scroller ───────────────── */}
      <section className="py-12 border-y border-fg/10">
        <Marquee items={["Motion", "WebGL", "Shaders", "Lenis", "R3F", "Spline"]} />
        <Marquee
          items={["Reusable", "Open Source", "No Templates", "Yours to own"]}
          reverse
          speed={40}
        />
      </section>

      {/* ── WORK GRID: staggered scroll reveal ─────────────────────── */}
      <section id="work" className="px-8 md:px-16 py-32">
        <FadeIn>
          <h2 className="font-display text-4xl md:text-5xl mb-16">
            Selected work
          </h2>
        </FadeIn>

        <Stagger gap={0.1}>
          <div className="grid md:grid-cols-2 gap-6">
            {work.map((item) => (
              <StaggerItem key={item.title}>
                <div className="group bg-muted rounded-2xl p-10 h-64 flex flex-col justify-end transition-colors hover:bg-accent hover:text-bg">
                  <h3 className="font-display text-3xl">{item.title}</h3>
                  <p className="font-sans text-fg/50 group-hover:text-bg/70 mt-2">
                    {item.tag}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </div>
        </Stagger>
      </section>

      {/* ── PARALLAX MOMENT ────────────────────────────────────────── */}
      <section className="px-8 md:px-16 py-32 flex justify-center">
        <Parallax speed={0.4}>
          <p className="font-display text-3xl md:text-5xl max-w-3xl text-center text-fg/80">
            Spend your boldness in one place. Keep everything else quiet.
          </p>
        </Parallax>
      </section>

      <footer className="px-8 md:px-16 py-16 border-t border-fg/10 font-sans text-sm text-fg/40 flex justify-between">
        <span>© Kinesis starter</span>
        <span>Built with open source only</span>
      </footer>
    </main>
  );
}
