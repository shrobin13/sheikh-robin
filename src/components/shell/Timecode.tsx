"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAppReducedMotion } from "@/lib/reduced-motion";

function formatTimecode(progress: number): string {
  // Map 0..1 scroll progress to 00:00:00 .. 00:04:00 (240s @ 24fps)
  const totalFrames = Math.round(progress * 240 * 24);
  const frames = totalFrames % 24;
  const totalSeconds = Math.floor(totalFrames / 24);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);

  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  const ff = String(frames).padStart(2, "0");
  return `${mm}:${ss}:${ff}`;
}

function getSceneLabel(pathname: string, progress: number): string {
  if (pathname.startsWith("/work/")) return "SCENE 04";
  if (pathname === "/work") return "SCENE 03";
  if (pathname.startsWith("/writing")) return "SCENE 05";
  if (pathname === "/about" || pathname === "/uses") return "SCENE 06";

  if (progress < 0.18) return "SCENE 01";
  if (progress < 0.45) return "SCENE 02";
  if (progress < 0.68) return "SCENE 03";
  if (progress < 0.85) return "SCENE 04";
  return "SCENE 05";
}

export function Timecode() {
  const pathname = usePathname();
  const reducedMotion = useAppReducedMotion();
  const { scrollYProgress } = useScroll();
  const [timecode, setTimecode] = useState("00:00:00");
  const [scene, setScene] = useState(() => getSceneLabel(pathname, 0));

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (reducedMotion) return;
    setTimecode(formatTimecode(latest));
    setScene(getSceneLabel(pathname, latest));
  });

  const displayScene = reducedMotion ? getSceneLabel(pathname, 0) : scene;
  const displayTime = reducedMotion ? "00:00:00" : timecode;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-6 right-5 z-40 hidden sm:flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#8A8174]"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#E2552D]" />
      <span>
        {displayScene} · {displayTime}
      </span>
    </div>
  );
}
