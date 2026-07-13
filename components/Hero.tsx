"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const stickers = [
  { text: "Co-founder @ M64", sub: "Lead engineer", top: "3%", left: "6%", rotate: -6, bg: "var(--marker)" },
  { text: "DONE: graduate ✓", sub: "May 2026", top: "5%", left: "58%", rotate: 8, bg: "#c9f5e2" },
  { text: "Full-stack", sub: "React → Node → AWS", top: "21%", left: "30%", rotate: -3, bg: "var(--card)" },
  { text: "AI / LLMs", sub: "Llama + agentic workflows", top: "38%", left: "4%", rotate: 4, bg: "#dbe6ff" },
  { text: "ERP systems", sub: "Odoo 19", top: "56%", left: "32%", rotate: 3, bg: "var(--marker)" },
  { text: "8 yrs coding", sub: "Since age 13", top: "72%", left: "4%", rotate: -4, bg: "#dbe6ff" },
  { text: "Cybersecurity", sub: "The defensive kind", top: "74%", left: "58%", rotate: 5, bg: "#ffe0d6" },
  { text: "Dubai, UAE", sub: "GMT+4", top: "90%", left: "30%", rotate: -2, bg: "#ffe0d6" },
  { text: "SG president", sub: "2025 — 2026", top: "38%", left: "60%", rotate: 6, bg: "var(--card)" },
];

export default function Hero() {
  const playgroundRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [burst, setBurst] = useState(false);
  const [dims, setDims] = useState<{ w: number; h: number } | null>(null);

  // Measure the playground so each sticker can fly out from its center.
  useEffect(() => {
    const el = playgroundRef.current;
    if (!el) return;
    const update = () => setDims({ w: el.clientWidth, h: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Vector from a sticker's resting spot to the playground center (in px),
  // used as its starting offset so it appears to burst from the button.
  const offsetToCenter = (top: string, left: string) => {
    if (!dims) return { x: 0, y: 0 };
    return {
      x: ((50 - parseFloat(left)) / 100) * dims.w,
      y: ((50 - parseFloat(top)) / 100) * dims.h,
    };
  };

  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <h1>
            Hi, I&apos;m Begad<span style={{ color: "var(--tomato)" }}>.</span>
          </h1>
          <p className="hero-tagline">
            I build software for <mark>real businesses</mark>: restaurants,
            construction firms, a garage, a government office.
          </p>
          <p className="hero-sub">
            Co-founder &amp; lead engineer at M64 Technologies in Dubai.
            Graduated from RIT Dubai in May, now looking for my next
            full-time engineering role.
          </p>
          <div className="hero-cta-row">
            <a href="#work" className="btn btn-primary">
              See the work
            </a>
            <a href="/notes" className="btn">
              Read my notes
            </a>
          </div>
        </div>

        <div className="playground" ref={playgroundRef}>
          <div className="burst-center">
            <AnimatePresence>
              {!burst && (
                <motion.button
                  key="clickme"
                  type="button"
                  className="burst-btn"
                  onClick={() => setBurst(true)}
                  aria-label="Open the sticker pile — a few things about me"
                  initial={reducedMotion ? false : { scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { scale: 0, opacity: 0, rotate: -12 }}
                  whileHover={reducedMotion ? undefined : { scale: 1.05, rotate: -2 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                >
                  Click me
                  <small>A few things about me</small>
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {burst && (
            <>
              <motion.span
                className="playground-hint"
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: reducedMotion ? 0 : 0.5 }}
                aria-hidden
              >
                ← Now drag them around
              </motion.span>
              {stickers.map((s, i) => {
                const start = offsetToCenter(s.top, s.left);
                return (
                  <motion.div
                    key={s.text}
                    className="sticker"
                    style={{ top: s.top, left: s.left, background: s.bg }}
                    drag={!reducedMotion}
                    dragConstraints={playgroundRef}
                    dragElastic={0.18}
                    dragTransition={{ bounceStiffness: 320, bounceDamping: 14 }}
                    whileDrag={{ scale: 1.08, rotate: 0, zIndex: 10 }}
                    whileHover={reducedMotion ? undefined : { scale: 1.04 }}
                    initial={
                      reducedMotion
                        ? { rotate: s.rotate }
                        : { x: start.x, y: start.y, scale: 0.2, opacity: 0, rotate: 0 }
                    }
                    animate={{ x: 0, y: 0, scale: 1, opacity: 1, rotate: s.rotate }}
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { delay: i * 0.055, type: "spring", stiffness: 240, damping: 15 }
                    }
                  >
                    {s.text}
                    <small>{s.sub}</small>
                  </motion.div>
                );
              })}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
