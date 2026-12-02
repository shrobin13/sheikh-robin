"use client";

import { useAppReducedMotion } from "@/lib/reduced-motion";

export function Grain() {
  const reducedMotion = useAppReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden opacity-[0.05]"
    >
      <svg
        className={`h-[120%] w-[120%] -left-[10%] -top-[10%] relative ${
          reducedMotion ? "" : "animate-grain-drift"
        }`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="noir-film-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#noir-film-grain)" />
      </svg>
    </div>
  );
}
