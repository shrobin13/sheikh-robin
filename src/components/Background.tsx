"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useState } from "react";
import { useAppReducedMotion } from "@/lib/reduced-motion";
import AshCanvas from "./AshCanvas";

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export default function Background() {
  const reduce = useAppReducedMotion();
  const [mono, setMono] = useState(false);

  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 75, damping: 28, mass: 0.5 });

  // Piecewise-linear keyframes matching the Noir Dusk -> Night -> Sunrise arc
  const worldY = useTransform(p, [0, 0.5, 0.8, 1], ["0vh", "26vh", "18vh", "0vh"]);
  const sunY = useTransform(p, [0, 0.35, 0.78, 1], ["0vh", "22vh", "22vh", "1vh"]);
  const duskOpacity = useTransform(p, [0, 0.42, 1], [1, 0, 0]);
  const dawnOpacity = useTransform(p, [0, 0.74, 1], [0, 0, 1]);
  const farX = useTransform(p, [0, 1], ["0vw", "-2.5vw"]);
  const nearX = useTransform(p, [0, 1], ["0vw", "-6vw"]);

  return (
    <>
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-0 overflow-hidden transition-[filter] duration-500 ${
          mono ? "grayscale contrast-[1.08]" : ""
        }`}
      >
        {/* Sky layers: night base, dusk fade-out, dawn fade-in */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to top, #1c0e08 0%, #0b0a09 48%)",
          }}
        />
        <motion.div
          className="absolute inset-0"
          style={{
            opacity: reduce ? 1 : duskOpacity,
            background:
              "linear-gradient(to top, #8c3616 0%, #4d1d0d 18%, #1d0e08 44%, transparent 72%)",
          }}
        />
        <motion.div
          className="absolute inset-0"
          style={{
            opacity: reduce ? 0 : dawnOpacity,
            background:
              "linear-gradient(to top, #c9803f 0%, #8a3a1a 16%, #2c130b 40%, transparent 68%)",
          }}
        />

        {/* Tilting horizon world: sun + far mesa + near ridge & cactus */}
        <motion.div
          className="absolute inset-0 will-change-transform"
          style={{ y: reduce ? "0vh" : worldY }}
        >
          <motion.div
            className="absolute left-1/2 bottom-[calc(24vh-45vmin)] h-[90vmin] w-[90vmin] -ml-[45vmin] rounded-full will-change-transform"
            style={{
              y: reduce ? "0vh" : sunY,
              background:
                "radial-gradient(circle, #ffe2b0 0 5%, rgba(255,160,90,.6) 11%, rgba(226,85,45,.26) 32%, transparent 62%)",
            }}
          />

          <motion.svg
            viewBox="0 0 1440 300"
            preserveAspectRatio="none"
            className="absolute -left-[6vw] bottom-0 block h-[30vh] w-[112vw] will-change-transform"
            style={{ x: reduce ? "0vw" : farX }}
          >
            <path
              d="M0 300V190H120L150 150H330L360 190H520L560 120H700L730 180H900L930 140H1100L1130 200H1300L1340 160H1440V300Z"
              fill="#150f0c"
              stroke="rgba(226,85,45,.4)"
              strokeWidth="1.5"
            />
          </motion.svg>

          <motion.svg
            viewBox="0 0 1440 300"
            preserveAspectRatio="none"
            className="absolute -left-[6vw] bottom-0 block h-[22vh] w-[112vw] will-change-transform"
            style={{ x: reduce ? "0vw" : nearX }}
          >
            <path
              d="M0 300V235C200 205 380 255 600 235S1000 200 1200 230S1380 238 1440 226V300Z"
              fill="#050404"
            />
            <path
              d="M1100 240V170M1100 214H1080V190M1100 204H1120V180"
              fill="none"
              stroke="#050404"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </motion.div>

        {/* Drifting ash particles */}
        <AshCanvas />

        {/* Vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 42%, transparent 48%, rgba(0,0,0,.7) 100%)",
          }}
        />

        {/* Animated film grain */}
        <motion.div
          className="absolute -inset-[10%] opacity-[0.08] will-change-transform"
          style={{ backgroundImage: GRAIN }}
          animate={
            reduce ? undefined : { x: [0, -4, 3, -2, 0], y: [0, 3, -4, 2, 0] }
          }
          transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Colour / Mono toggle */}
      <button
        type="button"
        aria-pressed={mono}
        onClick={() => setMono((m) => !m)}
        className="fixed top-20 right-5 z-40 hidden sm:inline-flex items-center rounded-full border border-[#F2E9DC]/20 bg-black/45 px-3.5 py-1.5 font-mono text-xs tracking-[0.08em] text-[#F2E9DC] transition-colors hover:border-[#E2552D] cursor-pointer"
      >
        {mono ? "Mono" : "Colour"}
      </button>
    </>
  );
}
