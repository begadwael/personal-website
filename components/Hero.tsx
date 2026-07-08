"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";

const stickers = [
  { text: "co-founder @ m64", sub: "lead engineer", top: "3%", left: "6%", rotate: -6, bg: "var(--marker)" },
  { text: "DONE: graduate ✓", sub: "may 2026", top: "5%", left: "58%", rotate: 8, bg: "#c9f5e2" },
  { text: "full-stack", sub: "react → node → aws", top: "21%", left: "30%", rotate: -3, bg: "var(--card)" },
  { text: "AI / LLMs", sub: "llama + agentic workflows", top: "38%", left: "4%", rotate: 4, bg: "#dbe6ff" },
  { text: "ERP systems", sub: "odoo 19", top: "56%", left: "32%", rotate: 3, bg: "var(--marker)" },
  { text: "8 yrs coding", sub: "since age 13", top: "72%", left: "4%", rotate: -4, bg: "#dbe6ff" },
  { text: "cybersecurity", sub: "the defensive kind", top: "74%", left: "58%", rotate: 5, bg: "#ffe0d6" },
  { text: "dubai, uae", sub: "GMT+4", top: "90%", left: "30%", rotate: -2, bg: "#ffe0d6" },
  { text: "SG president", sub: "2025 — 2026", top: "38%", left: "60%", rotate: 6, bg: "var(--card)" },
];

export default function Hero() {
  const playgroundRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <h1>
            hi, i&apos;m begad<span style={{ color: "var(--tomato)" }}>.</span>
          </h1>
          <p className="hero-tagline">
            i build software for <mark>real businesses</mark>: restaurants,
            construction firms, a garage, a government office.
          </p>
          <p className="hero-sub">
            co-founder &amp; lead engineer at m64 technologies in dubai.
            graduated from RIT dubai in may, now looking for my next
            full-time engineering role.
          </p>
          <div className="hero-cta-row">
            <a href="#work" className="btn btn-primary">
              see the work
            </a>
            <a href="/notes" className="btn">
              read my notes
            </a>
          </div>
        </div>

        <div className="playground" ref={playgroundRef} aria-hidden>
          <span className="playground-hint">← you can drag these</span>
          {stickers.map((s, i) => (
            <motion.div
              key={s.text}
              className="sticker"
              style={{ top: s.top, left: s.left, background: s.bg, rotate: s.rotate }}
              drag={!reducedMotion}
              dragConstraints={playgroundRef}
              dragElastic={0.18}
              dragTransition={{ bounceStiffness: 320, bounceDamping: 14 }}
              whileDrag={{ scale: 1.08, rotate: 0, zIndex: 10 }}
              whileHover={reducedMotion ? undefined : { scale: 1.04 }}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.6, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.09, type: "spring", stiffness: 260, damping: 18 }}
            >
              {s.text}
              <small>{s.sub}</small>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
