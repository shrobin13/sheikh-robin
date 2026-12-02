"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import AshCanvas from "./AshCanvas";

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export default function Background() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 30, mass: 0.5 });

  const emberOpacity = useTransform(p, [0, 0.3, 0.7, 1], [0.85, 1, 0.9, 1]);
  const emberScale = useTransform(p, [0, 1], [1, 1.25]);
  const sunY = useTransform(p, [0, 1], ["0%", "-14%"]);
  const sunOpacity = useTransform(p, [0, 0.5, 1], [0.7, 1, 0.8]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* 1. ember horizon */}
      <motion.div
        className="absolute inset-0"
        style={{
          opacity: reduce ? 1 : emberOpacity,
          scale: reduce ? 1 : emberScale,
          transformOrigin: "50% 100%",
          background:
            "radial-gradient(130% 60% at 50% 105%, rgba(226,85,45,.55), rgba(226,85,45,.18) 42%, transparent 72%)",
        }}
      />
      {/* 2. sun glow sitting on the horizon */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[45svh]"
        style={{
          y: reduce ? 0 : sunY,
          opacity: reduce ? 1 : sunOpacity,
          background:
            "radial-gradient(45% 55% at 50% 100%, rgba(255,170,90,.42), rgba(255,140,70,.12) 55%, transparent 75%)",
        }}
      />
      {/* 3. horizon line */}
      <div
        className="absolute inset-x-0 bottom-[12svh] h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(226,85,45,.55), transparent)",
        }}
      />
      {/* 4. drifting ash */}
      <AshCanvas />
      {/* 5. film grain (jitters a few px, off for reduced motion) */}
      <motion.div
        className="absolute -inset-[10%] opacity-[0.09]"
        style={{ backgroundImage: GRAIN }}
        animate={
          reduce ? undefined : { x: [0, -4, 3, -2, 0], y: [0, 3, -4, 2, 0] }
        }
        transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
      />
      {/* 6. vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 50%, rgba(0,0,0,.65) 100%)",
        }}
      />
    </div>
  );
}
