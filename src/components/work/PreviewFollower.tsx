"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useSyncExternalStore } from "react";
import type { ProjectMeta } from "@/lib/content";
import { useAppReducedMotion } from "@/lib/reduced-motion";

function subscribeFinePointer(cb: () => void) {
  const mql = window.matchMedia("(pointer: fine)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function getFinePointerSnapshot() {
  return window.matchMedia("(pointer: fine)").matches;
}

export function PreviewFollower({
  project,
}: {
  project: ProjectMeta | null;
}) {
  const reducedMotion = useAppReducedMotion();
  const isFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    () => false
  );

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 180, damping: 24 });
  const y = useSpring(rawY, { stiffness: 180, damping: 24 });

  useEffect(() => {
    if (reducedMotion || !isFinePointer) return;

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX + 24);
      rawY.set(e.clientY - 96);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reducedMotion, isFinePointer, rawX, rawY]);

  if (reducedMotion || !isFinePointer) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed top-0 left-0 z-40 hidden lg:block will-change-transform"
    >
      <AnimatePresence mode="wait">
        {project && (
          <motion.div
            key={project.slug}
            initial={{ clipPath: "inset(100% 0% 0% 0%)", opacity: 0.6 }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)", opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="w-72 bg-[#141210] p-5 border-t-2"
            style={{ borderTopColor: project.previewAccent }}
          >
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#8A8174] uppercase">
              {project.category} · {project.year}
            </p>
            <p className="mt-2 font-display text-2xl text-[#F2E9DC]">
              {project.shortTitle}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#8A8174]">
              {project.outcome}
            </p>
            <div className="mt-4 h-px w-full bg-[#8A8174]/20" />
            <p className="mt-3 font-mono text-[10px] tracking-[0.14em] text-[#C9A66B] uppercase">
              {project.stack.slice(0, 4).join(" · ")}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
