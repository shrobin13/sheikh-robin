"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useAppReducedMotion } from "@/lib/reduced-motion";

function formatTimecode(progress: number): string {
  // Map 0..1 scroll progress to 00:00:00 .. 00:04:00 (240s @ 24fps)
  const clamped = Math.max(0, Math.min(1, progress));
  const totalFrames = Math.round(clamped * 240 * 24);
  const frames = totalFrames % 24;
  const totalSeconds = Math.floor(totalFrames / 24);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);

  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  const ff = String(frames).padStart(2, "0");
  return `${mm}:${ss}:${ff}`;
}

function getRouteScene(pathname: string): string {
  if (pathname === "/work" || pathname.startsWith("/work/")) return "SCENE 02";
  if (pathname.startsWith("/writing")) return "SCENE 03";
  if (pathname === "/about" || pathname === "/uses") return "SCENE 04";
  return "SCENE 01";
}

function getActiveDomScene(pathname: string): string {
  if (pathname !== "/") return getRouteScene(pathname);
  if (typeof document === "undefined") return "SCENE 01";

  const nodes = document.querySelectorAll<HTMLElement>("[data-scene]");
  const threshold = window.innerHeight * 0.45;
  let current = "SCENE 01";

  nodes.forEach((node) => {
    const label = node.dataset.scene;
    if (!label) return;
    if (node.getBoundingClientRect().top <= threshold) {
      current = label;
    }
  });

  return current;
}

export function Timecode() {
  const pathname = usePathname();
  const reducedMotion = useAppReducedMotion();
  const { scrollYProgress } = useScroll();
  const [timecode, setTimecode] = useState("00:00:00");
  const [scene, setScene] = useState(() => getRouteScene(pathname));

  const syncScene = useCallback(
    (progress: number) => {
      setScene(getActiveDomScene(pathname));
      if (!reducedMotion) {
        setTimecode(formatTimecode(progress));
      }
    },
    [pathname, reducedMotion]
  );

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setScene(getActiveDomScene(pathname));
      if (!reducedMotion) {
        setTimecode(formatTimecode(scrollYProgress.get()));
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname, reducedMotion, scrollYProgress]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    syncScene(latest);
  });

  const displayScene = reducedMotion ? getRouteScene(pathname) : scene;
  const displayTime = reducedMotion ? "00:00:00" : timecode;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-5 right-5 z-40 hidden sm:flex items-center gap-2 border border-[#e8b872]/20 bg-[#080706]/80 px-3 py-1.5 font-mono text-[11px] tracking-[0.18em] text-[#e8b872] backdrop-blur-md"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#ff7a3d]" />
      <span className="tabular-nums">
        {displayScene} · {displayTime}
      </span>
    </div>
  );
}
