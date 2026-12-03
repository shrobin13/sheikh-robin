"use client";

import { getLenis } from "@/lib/lenis";
import { useAppReducedMotion } from "@/lib/reduced-motion";

export function BackToTop() {
  const reducedMotion = useAppReducedMotion();

  const handleClick = () => {
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { immediate: reducedMotion });
      return;
    }
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="group inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase text-[#A89F92] transition-colors hover:text-[#ff7a3d] cursor-pointer"
    >
      <span>Back to top</span>
      <span
        aria-hidden="true"
        className="inline-block transition-transform duration-200 group-hover:-translate-y-0.5"
      >
        ↑
      </span>
    </button>
  );
}
