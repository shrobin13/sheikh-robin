"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useAppReducedMotion } from "@/lib/reduced-motion";

export function EmberHorizon() {
  const reducedMotion = useAppReducedMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -72]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0B0A09]"
    >
      <motion.div
        style={reducedMotion ? undefined : { y }}
        className="absolute inset-x-0 top-[58vh] will-change-transform"
      >
        {/* Thin ember horizon line */}
        <div
          className="h-px w-full opacity-55"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(201,166,107,0.18) 18%, rgba(226,85,45,0.7) 50%, rgba(201,166,107,0.18) 82%, transparent 100%)",
          }}
        />
        {/* Soft warm atmospheric glow beneath the horizon */}
        <div
          className="h-64 w-full -mt-12 opacity-30"
          style={{
            background:
              "radial-gradient(60% 55% at 50% 18%, rgba(226, 85, 45, 0.24) 0%, rgba(201, 166, 107, 0.06) 45%, transparent 75%)",
          }}
        />
      </motion.div>
    </div>
  );
}
