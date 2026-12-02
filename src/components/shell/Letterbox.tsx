"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useAppReducedMotion } from "@/lib/reduced-motion";

export function Letterbox() {
  const reducedMotion = useAppReducedMotion();
  const { scrollYProgress } = useScroll();
  // Subtle camera push-in: bars close slightly from 1.0 to 1.45 on scroll
  const scaleY = useTransform(scrollYProgress, [0, 0.35], [1, 1.45]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-35">
      <motion.div
        style={reducedMotion ? undefined : { scaleY }}
        className="fixed inset-x-0 top-0 h-3 md:h-4 origin-top bg-[#060505] border-b border-[#8A8174]/10 will-change-transform"
      />
      <motion.div
        style={reducedMotion ? undefined : { scaleY }}
        className="fixed inset-x-0 bottom-0 h-3 md:h-4 origin-bottom bg-[#060505] border-t border-[#8A8174]/10 will-change-transform"
      />
    </div>
  );
}
