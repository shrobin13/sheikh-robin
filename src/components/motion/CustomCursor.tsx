"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useSyncExternalStore } from "react";
import { useAppReducedMotion } from "@/lib/reduced-motion";

function subscribeFinePointer(cb: () => void) {
  const mql = window.matchMedia("(pointer: fine)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function getFinePointerSnapshot() {
  return window.matchMedia("(pointer: fine)").matches;
}

export function CustomCursor({
  active,
  label = "VIEW",
}: {
  active: boolean;
  label?: string;
}) {
  const reducedMotion = useAppReducedMotion();
  const isFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    () => false
  );

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 420, damping: 32 });
  const y = useSpring(rawY, { stiffness: 420, damping: 32 });

  useEffect(() => {
    if (reducedMotion || !isFinePointer) return;

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reducedMotion, isFinePointer, rawX, rawY]);

  if (reducedMotion || !isFinePointer) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed top-0 left-0 z-50 -translate-x-1/2 -translate-y-1/2 will-change-transform"
    >
      <motion.div
        animate={{
          scale: active ? 1 : 0.2,
          opacity: active ? 1 : 0,
        }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="flex h-16 w-16 items-center justify-center rounded-full border border-[#E2552D] bg-[#0B0A09]/85 backdrop-blur-sm"
      >
        <span className="font-mono text-[10px] tracking-[0.2em] text-[#F2E9DC] uppercase">
          {label}
        </span>
      </motion.div>
    </motion.div>
  );
}
