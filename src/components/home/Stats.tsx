"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import codeforcesData from "@/lib/data/codeforces.json";
import { useAppReducedMotion } from "@/lib/reduced-motion";
import { SITE } from "@/lib/site-data";

function CountUp({
  target,
  decimals = 0,
  suffix = "",
}: {
  target: number;
  decimals?: number;
  suffix?: string;
}) {
  const reducedMotion = useAppReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (reducedMotion || !inView) return;

    const duration = 900;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setValue(target * eased);
      if (elapsed < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, reducedMotion]);

  const current = reducedMotion || !inView ? target : value;
  const formatted =
    decimals > 0 ? current.toFixed(decimals) : String(Math.round(current));

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

export function Stats() {
  const reducedMotion = useAppReducedMotion();
  const history = codeforcesData.ratingHistory ?? [];
  const cfSolved = codeforcesData.solvedCount || 151;

  // Build SVG polyline path for Codeforces rating history
  const width = 420;
  const height = 120;
  const pad = 12;

  let pathD = "";
  let points: Array<{ x: number; y: number; rating: number; name: string }> = [];

  if (history.length > 0) {
    const ratings = history.map((h) => h.rating);
    const minR = Math.min(...ratings) - 40;
    const maxR = Math.max(...ratings) + 40;
    const spanR = Math.max(maxR - minR, 1);

    points = history.map((h, idx) => {
      const x =
        history.length === 1
          ? width / 2
          : pad + (idx / (history.length - 1)) * (width - pad * 2);
      const y =
        height - pad - ((h.rating - minR) / spanR) * (height - pad * 2);
      return { x, y, rating: h.rating, name: h.contestName };
    });

    pathD = points
      .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(" ");
  }

  return (
    <section
      aria-labelledby="stats-heading"
      className="mx-auto max-w-6xl px-6 py-20 md:px-10"
    >
      <div className="border-t border-[#8A8174]/25 pt-8">
        <p className="font-mono text-xs tracking-[0.24em] text-[#8A8174] uppercase">
          SCENE 05 — NUMBERS
        </p>
        <h2
          id="stats-heading"
          className="mt-2 font-display text-4xl md:text-5xl tracking-tight text-[#F2E9DC]"
        >
          Problem Solving &amp; Academics
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-8 border-b border-[#8A8174]/20 pb-12 lg:grid-cols-4">
        <div>
          <p className="font-display text-5xl md:text-6xl text-[#F2E9DC]">
            <CountUp target={cfSolved} />
          </p>
          <p className="mt-2 font-mono text-xs tracking-[0.16em] text-[#8A8174] uppercase">
            Codeforces Solved
          </p>
        </div>

        <div>
          <p className="font-display text-5xl md:text-6xl text-[#F2E9DC]">
            <CountUp target={40} suffix="+" />
          </p>
          <p className="mt-2 font-mono text-xs tracking-[0.16em] text-[#8A8174] uppercase">
            LeetCode Solved
          </p>
        </div>

        <div>
          <p className="font-display text-5xl md:text-6xl text-[#E2552D]">
            <CountUp target={190} suffix="+" />
          </p>
          <p className="mt-2 font-mono text-xs tracking-[0.16em] text-[#8A8174] uppercase">
            Total C++ Problems
          </p>
        </div>

        <div>
          <p className="font-display text-5xl md:text-6xl text-[#C9A66B]">
            <CountUp target={3.34} decimals={2} />
          </p>
          <p className="mt-2 font-mono text-xs tracking-[0.16em] text-[#8A8174] uppercase">
            CGPA / 4.00 (5th Sem)
          </p>
        </div>
      </div>

      {/* Codeforces rating chart from build-time JSON */}
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
        <div className="space-y-2 md:col-span-5">
          <p className="font-mono text-xs tracking-[0.18em] text-[#C9A66B] uppercase">
            Codeforces · @{codeforcesData.handle}
          </p>
          <p className="text-sm leading-relaxed text-[#8A8174]">
            Focus on dynamic programming, combinatorics, and greedy algorithms.
            {codeforcesData.rating !== null && (
              <span className="block mt-1 text-[#F2E9DC]">
                Current rating: {codeforcesData.rating} (max{" "}
                {codeforcesData.maxRating ?? codeforcesData.rating})
              </span>
            )}
          </p>
          <div className="flex gap-5 pt-2 font-mono text-xs tracking-[0.14em] uppercase">
            <a
              href={SITE.codeforces}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F2E9DC] underline decoration-[#8A8174]/50 underline-offset-4 hover:decoration-[#E2552D]"
            >
              Codeforces ↗
            </a>
            <a
              href={SITE.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F2E9DC] underline decoration-[#8A8174]/50 underline-offset-4 hover:decoration-[#E2552D]"
            >
              LeetCode ↗
            </a>
          </div>
        </div>

        <div className="md:col-span-7">
          {points.length > 0 ? (
            <div className="border-y border-[#8A8174]/20 py-4">
              <svg
                viewBox={`0 0 ${width} ${height}`}
                className="h-32 w-full overflow-visible"
                role="img"
                aria-label={`Codeforces rating progression across ${points.length} contests`}
              >
                <line
                  x1={pad}
                  y1={height - pad}
                  x2={width - pad}
                  y2={height - pad}
                  stroke="#8A8174"
                  strokeOpacity="0.25"
                  strokeWidth="1"
                />
                <motion.path
                  d={pathD}
                  fill="none"
                  stroke="#E2552D"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={reducedMotion ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, margin: "-15%" }}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { duration: 1.1, ease: [0.22, 1, 0.36, 1] }
                  }
                />
                {points.map((pt, i) => (
                  <circle
                    key={i}
                    cx={pt.x}
                    cy={pt.y}
                    r="3.5"
                    fill="#0B0A09"
                    stroke="#C9A66B"
                    strokeWidth="1.5"
                  >
                    <title>
                      {pt.name}: {pt.rating}
                    </title>
                  </circle>
                ))}
              </svg>
            </div>
          ) : (
            <p className="font-mono text-xs text-[#8A8174]">
              Rating history unavailable at build time.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
