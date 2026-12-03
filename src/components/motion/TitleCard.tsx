"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useAppReducedMotion } from "@/lib/reduced-motion";

interface TitleCardProps {
  scene: string;
  line: string;
  sceneId?: string;
}

export function TitleCard({ scene, line, sceneId }: TitleCardProps) {
  const reducedMotion = useAppReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0.12, 0.36, 0.64, 0.88],
    [0, 1, 1, 0]
  );
  const y = useTransform(scrollYProgress, [0.12, 0.45], [24, 0]);
  const scale = useTransform(scrollYProgress, [0.12, 0.45], [0.96, 1]);
  const hairlineScaleX = useTransform(scrollYProgress, [0.12, 0.45], [0, 1]);

  if (reducedMotion) {
    return (
      <div
        data-scene={sceneId}
        aria-label={`${scene}: ${line}`}
        className="flex items-center justify-center px-6 pt-24 pb-10 text-center"
      >
        <div className="w-full max-w-2xl space-y-3">
          <p className="font-mono text-xs tracking-[0.28em] text-[#e8b872] uppercase">
            {scene}
          </p>
          <p className="font-display text-4xl sm:text-6xl leading-[1.05] tracking-tight text-[#f3eadc]">
            {line}
          </p>
          <div className="mx-auto h-px w-40 bg-[#ff7a3d]/80" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      data-scene={sceneId}
      aria-label={`${scene}: ${line}`}
      className="flex items-center justify-center px-6 pt-24 pb-12 md:pt-32 md:pb-16 text-center"
    >
      <motion.div
        style={{ opacity, y, scale }}
        className="w-full max-w-2xl space-y-3.5 will-change-transform"
      >
        <p className="font-mono text-xs tracking-[0.3em] text-[#e8b872] uppercase">
          {scene}
        </p>
        <p className="font-display text-5xl sm:text-7xl leading-[1.02] tracking-tight text-[#f3eadc]">
          {line}
        </p>
        <motion.div
          style={{ scaleX: hairlineScaleX }}
          className="mx-auto h-px w-44 origin-center bg-[#ff7a3d]/85 will-change-transform"
        />
      </motion.div>
    </div>
  );
}
