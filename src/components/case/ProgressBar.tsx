"use client";

import { motion, useScroll } from "framer-motion";
import { useAppReducedMotion } from "@/lib/reduced-motion";

export function ProgressBar() {
  const reducedMotion = useAppReducedMotion();
  const { scrollYProgress } = useScroll();

  if (reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[#ff7a3d] will-change-transform"
    />
  );
}
