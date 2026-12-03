"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";
import codeforcesData from "@/lib/data/codeforces.json";
import { ease } from "@/lib/motion";
import { useAppReducedMotion } from "@/lib/reduced-motion";
import { SITE } from "@/lib/site-data";

function CountNumber({
  to,
  decimals = 0,
  suffix = "",
}: {
  to: number;
  decimals?: number;
  suffix?: string;
}) {
  const reducedMotion = useAppReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inV = useInView(ref, { once: true, amount: 0.6 });
  const v = useMotionValue(0);
  const text = useTransform(v, (n) =>
    decimals > 0 ? `${n.toFixed(decimals)}${suffix}` : `${Math.round(n)}${suffix}`
  );

  useEffect(() => {
    if (reducedMotion) {
      v.set(to);
      return;
    }
    if (inV) {
      const ctrl = animate(v, to, { duration: 1.6, ease });
      return () => ctrl.stop();
    }
  }, [inV, to, reducedMotion, v]);

  if (reducedMotion) {
    const staticText =
      decimals > 0 ? `${to.toFixed(decimals)}${suffix}` : `${to}${suffix}`;
    return <span className="tabular-nums">{staticText}</span>;
  }

  return (
    <motion.span ref={ref} className="tabular-nums">
      {text}
    </motion.span>
  );
}

export function Stats() {
  const reducedMotion = useAppReducedMotion();
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInView = useInView(chartRef, { once: true, amount: 0.4 });
  const history = codeforcesData.ratingHistory ?? [];
  const cfSolved = codeforcesData.solvedCount || 151;

  const width = 460;
  const height = 140;
  const padLeft = 36;
  const padRight = 14;
  const padY = 16;

  let pathD = "";
  let minR = 0;
  let maxR = 0;
  let points: Array<{ x: number; y: number; rating: number; name: string }> = [];

  if (history.length > 0) {
    const ratings = history.map((h) => h.rating);
    minR = Math.floor((Math.min(...ratings) - 40) / 50) * 50;
    maxR = Math.ceil((Math.max(...ratings) + 40) / 50) * 50;
    const spanR = Math.max(maxR - minR, 1);

    points = history.map((h, idx) => {
      const x =
        history.length === 1
          ? (padLeft + width - padRight) / 2
          : padLeft +
            (idx / (history.length - 1)) * (width - padLeft - padRight);
      const y =
        height - padY - ((h.rating - minR) / spanR) * (height - padY * 2);
      return { x, y, rating: h.rating, name: h.contestName };
    });

    pathD = points
      .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(" ");
  }

  return (
    <section
      data-scene="SCENE 05"
      aria-label="Problem solving and academic numbers"
      className="mx-auto max-w-7xl px-6 pb-24 md:px-10 md:pb-32"
    >
      <div className="flex items-center justify-end gap-5 border-t border-[#3a2c22] pt-4 pb-5 font-mono text-xs tracking-[0.18em] uppercase">
        <a
          href={SITE.codeforces}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#e8b872] transition-colors hover:text-[#ff7a3d]"
        >
          Codeforces ↗
        </a>
        <a
          href={SITE.leetcode}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#e8b872] transition-colors hover:text-[#ff7a3d]"
        >
          LeetCode ↗
        </a>
      </div>

      <div className="grid grid-cols-2 gap-8 border border-[#3a2c22] bg-[rgba(15,12,10,0.78)] px-6 py-10 backdrop-blur-[8px] md:px-8 lg:grid-cols-4">
        <div>
          <p className="font-display text-5xl md:text-6xl text-[#f3eadc]">
            <CountNumber to={cfSolved} />
          </p>
          <p className="mt-2 font-mono text-xs tracking-[0.16em] text-[#A89F92] uppercase">
            Codeforces Solved
          </p>
        </div>

        <div>
          <p className="font-display text-5xl md:text-6xl text-[#f3eadc]">
            <CountNumber to={40} suffix="+" />
          </p>
          <p className="mt-2 font-mono text-xs tracking-[0.16em] text-[#A89F92] uppercase">
            LeetCode Solved
          </p>
        </div>

        <div>
          <p className="font-display text-5xl md:text-6xl text-[#ff7a3d]">
            <CountNumber to={190} suffix="+" />
          </p>
          <p className="mt-2 font-mono text-xs tracking-[0.16em] text-[#A89F92] uppercase">
            Total C++ Problems
          </p>
        </div>

        <div>
          <p className="font-display text-5xl md:text-6xl text-[#f3eadc]">
            <CountNumber to={3.34} decimals={2} />
          </p>
          <p className="mt-2 font-mono text-xs tracking-[0.16em] text-[#A89F92] uppercase">
            CGPA / 4.00
          </p>
        </div>
      </div>

      {/* Codeforces rating chart from build-time JSON */}
      <div
        ref={chartRef}
        className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center"
      >
        <div className="space-y-2 md:col-span-5">
          <p className="font-mono text-xs tracking-[0.18em] text-[#e8b872] uppercase">
            Codeforces · @{codeforcesData.handle}
          </p>
          <p className="text-sm text-[#A89F92]">
            DP, combinatorics, greedy
            {codeforcesData.rating !== null && (
              <span>
                {" "}
                · Rating:{" "}
                <span className="text-[#f3eadc]">{codeforcesData.rating}</span>
              </span>
            )}
          </p>
          <div className="flex gap-5 pt-1 font-mono text-xs tracking-[0.14em] uppercase">
            <a
              href={SITE.codeforces}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f3eadc] underline decoration-[#A89F92]/50 underline-offset-4 hover:decoration-[#ff7a3d]"
            >
              Codeforces ↗
            </a>
            <a
              href={SITE.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f3eadc] underline decoration-[#A89F92]/50 underline-offset-4 hover:decoration-[#ff7a3d]"
            >
              LeetCode ↗
            </a>
          </div>
        </div>

        <div className="md:col-span-7">
          {points.length > 0 ? (
            <div className="border-y border-[#A89F92]/20 py-4">
              <svg
                viewBox={`0 0 ${width} ${height}`}
                className="h-36 w-full overflow-visible"
                role="img"
                aria-label={`Codeforces rating progression across ${points.length} contests`}
              >
                {/* Y-axis ticks (min & max) */}
                <text
                  x="0"
                  y={padY + 4}
                  fill="#A89F92"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {maxR}
                </text>
                <text
                  x="0"
                  y={height - padY}
                  fill="#A89F92"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {minR}
                </text>
                <line
                  x1={padLeft}
                  y1={padY}
                  x2={width - padRight}
                  y2={padY}
                  stroke="#A89F92"
                  strokeOpacity="0.15"
                  strokeWidth="1"
                />
                <line
                  x1={padLeft}
                  y1={height - padY}
                  x2={width - padRight}
                  y2={height - padY}
                  stroke="#A89F92"
                  strokeOpacity="0.25"
                  strokeWidth="1"
                />
                <motion.path
                  d={pathD}
                  fill="none"
                  stroke="#ff7a3d"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={reducedMotion ? false : { pathLength: 0 }}
                  animate={reducedMotion || chartInView ? { pathLength: 1 } : { pathLength: 0 }}
                  transition={{ duration: 1.6, ease }}
                />
                {points.map((pt, i) => (
                  <motion.circle
                    key={i}
                    cx={pt.x}
                    cy={pt.y}
                    r="4"
                    fill="#0B0A09"
                    stroke="#e8b872"
                    strokeWidth="1.5"
                    style={{ transformBox: "fill-box", transformOrigin: "center" }}
                    initial={reducedMotion ? false : { scale: 0, opacity: 0 }}
                    animate={
                      reducedMotion || chartInView
                        ? { scale: 1, opacity: 1 }
                        : { scale: 0, opacity: 0 }
                    }
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : {
                            type: "spring",
                            stiffness: 320,
                            damping: 20,
                            delay: 0.35 + i * 0.14,
                          }
                    }
                  >
                    <title>{`${pt.name}: ${pt.rating}`}</title>
                  </motion.circle>
                ))}
              </svg>
            </div>
          ) : (
            <p className="font-mono text-xs text-[#A89F92]">
              Rating history unavailable at build time.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
