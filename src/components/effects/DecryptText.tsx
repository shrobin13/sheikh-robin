"use client";

import { useEffect, useRef } from "react";
import { TOKENS } from "./FrontierMatrixRain";
import { computeDecryptedFrame } from "./decrypt-logic";

interface DecryptTextProps {
  text: string;
  durationMs?: number;
  className?: string;
}

export function DecryptText({
  text,
  durationMs = 900,
  className = "",
}: DecryptTextProps) {
  const textSpanRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = textSpanRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches || !text) {
      el.textContent = text;
      return;
    }

    let rafId = 0;
    let startTime: number | null = null;
    let lastTick = 0;

    const step = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const elapsed = timestamp - startTime;
      const progress = Math.min(1, elapsed / durationMs);

      if (progress >= 1) {
        el.textContent = text;
        return;
      }

      if (timestamp - lastTick >= 33) {
        lastTick = timestamp;
        el.textContent = computeDecryptedFrame(text, progress, TOKENS);
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [text, durationMs]);

  return (
    <span className={`inline-grid ${className}`}>
      <span
        aria-hidden="true"
        className="invisible col-start-1 row-start-1 select-none"
      >
        {text}
      </span>
      <span ref={textSpanRef} className="col-start-1 row-start-1">
        {text}
      </span>
    </span>
  );
}
