"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { useAppReducedMotion } from "@/lib/reduced-motion";

interface MagneticProps {
  children: React.ReactNode;
  radius?: number;
  strength?: number;
  className?: string;
}

function subscribeFinePointer(cb: () => void) {
  const mql = window.matchMedia("(pointer: fine)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function getFinePointerSnapshot() {
  return window.matchMedia("(pointer: fine)").matches;
}

export function Magnetic({
  children,
  radius = 80,
  strength = 0.28,
  className = "",
}: MagneticProps) {
  const reducedMotion = useAppReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    () => false
  );

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 220, damping: 20 });
  const y = useSpring(rawY, { stiffness: 220, damping: 20 });

  useEffect(() => {
    if (reducedMotion || !isFinePointer) return;

    const handleMove = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);

      if (dist < radius) {
        rawX.set(dx * strength);
        rawY.set(dy * strength);
      } else {
        rawX.set(0);
        rawY.set(0);
      }
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [reducedMotion, isFinePointer, radius, strength, rawX, rawY]);

  if (reducedMotion || !isFinePointer) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
