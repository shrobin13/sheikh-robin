"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useAppReducedMotion } from "@/lib/reduced-motion";

interface TitleCardProps {
  scene: string;
  line: string;
}

export function TitleCard({ scene, line }: TitleCardProps) {
  const reducedMotion = useAppReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0.15, 0.38, 0.62, 0.85],
    [0, 1, 1, 0]
  );
  const letterSpacing = useTransform(
    scrollYProgress,
    [0.15, 0.48],
    ["0.55em", "0.24em"]
  );
  const y = useTransform(scrollYProgress, [0.15, 0.48], [20, 0]);
  const hairlineScaleX = useTransform(scrollYProgress, [0.15, 0.48], [0, 1]);

  if (reducedMotion) {
    return (
      <div
        aria-label={`${scene}: ${line}`}
        className="flex items-center justify-center px-6 pt-16 pb-8 text-center"
      >
        <div className="w-full max-w-2xl space-y-3">
          <p className="font-mono text-xs tracking-[0.24em] text-[#A89F92] uppercase">
            {scene}
          </p>
          <p className="font-display text-4xl sm:text-6xl leading-[1.05] tracking-tight text-[#F2E9DC]">
            {line}
          </p>
          <div className="mx-auto h-px w-40 bg-[#E2552D]/70" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      aria-label={`${scene}: ${line}`}
      className="flex h-[42svh] max-h-[50svh] items-center justify-center px-6 text-center"
    >
      <motion.div
        style={{ opacity, y }}
        className="w-full max-w-2xl space-y-3 will-change-transform"
      >
        <motion.p
          style={{ letterSpacing }}
          className="font-mono text-xs text-[#A89F92] uppercase"
        >
          {scene}
        </motion.p>
        <p className="font-display text-5xl sm:text-7xl leading-[1.05] tracking-tight text-[#F2E9DC]">
          {line}
        </p>
        <motion.div
          style={{ scaleX: hairlineScaleX }}
          className="mx-auto h-px w-48 origin-center bg-[#E2552D]/70 will-change-transform"
        />
      </motion.div>
    </div>
  );
}
