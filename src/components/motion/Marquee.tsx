"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useRef } from "react";
import { useAppReducedMotion } from "@/lib/reduced-motion";

const ITEMS = [
  "TypeScript",
  "Node.js",
  "NestJS",
  "PostgreSQL",
  "Redis",
  "Next.js",
];

export function Marquee() {
  const reducedMotion = useAppReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 300,
  });
  const speedMultiplier = useTransform(
    smoothVelocity,
    [-2000, 0, 2000],
    [-2.5, 1, 2.5]
  );
  const directionFactor = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reducedMotion) return;
    const mult = speedMultiplier.get();
    if (mult < 0) directionFactor.current = -1;
    else if (mult > 0) directionFactor.current = 1;

    const moveBy =
      directionFactor.current * -1 * 6 * Math.abs(mult) * (delta / 1000);
    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  if (reducedMotion) {
    return (
      <div className="border-y border-[#8A8174]/20 py-6 px-6 overflow-x-auto">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-6 font-mono text-xs tracking-[0.22em] text-[#8A8174] uppercase">
          {ITEMS.map((item, i) => (
            <span key={item} className="flex items-center gap-6">
              <span>{item}</span>
              {i < ITEMS.length - 1 && (
                <span className="text-[#E2552D]" aria-hidden="true">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-[#8A8174]/20 py-6 select-none"
    >
      <motion.div
        style={{ x }}
        className="flex w-max whitespace-nowrap will-change-transform"
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex items-center gap-8 pr-8 font-mono text-xs md:text-sm tracking-[0.24em] text-[#8A8174] uppercase"
          >
            {ITEMS.map((item) => (
              <span key={`${copy}-${item}`} className="flex items-center gap-8">
                <span className="text-[#F2E9DC]/85">{item}</span>
                <span className="text-[#E2552D]">·</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
