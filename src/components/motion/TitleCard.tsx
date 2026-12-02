"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useAppReducedMotion } from "@/lib/reduced-motion";

interface TitleCardProps {
  scene: string;
  line: string;
}

export function TitleCard({ scene, line }: TitleCardProps) {
  const reducedMotion = useAppReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });

  if (reducedMotion) {
    return (
      <div
        aria-label={`${scene}: ${line}`}
        className="flex min-h-[45vh] items-center justify-center px-6 py-16 text-center"
      >
        <div className="space-y-3">
          <p className="font-mono text-xs tracking-[0.26em] text-[#8A8174] uppercase">
            {scene}
          </p>
          <p className="font-display text-4xl sm:text-6xl tracking-tight text-[#F2E9DC]">
            {line}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      aria-label={`${scene}: ${line}`}
      className="flex min-h-[100svh] items-center justify-center px-6 text-center"
    >
      <motion.div
        initial={{ opacity: 0.15, y: 12 }}
        animate={
          inView
            ? { opacity: [0.15, 1, 1, 0.25], y: [12, 0, 0, -6] }
            : { opacity: 0.15, y: 12 }
        }
        transition={{
          duration: 2.2,
          times: [0, 0.2, 0.75, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        className="space-y-4 will-change-transform"
      >
        <p className="font-mono text-xs tracking-[0.28em] text-[#8A8174] uppercase">
          {scene}
        </p>
        <p className="font-display text-5xl sm:text-7xl tracking-tight text-[#F2E9DC]">
          {line}
        </p>
      </motion.div>
    </div>
  );
}
