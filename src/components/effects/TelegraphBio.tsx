"use client";

import { useEffect, useRef } from "react";

interface TelegraphBioProps {
  text: string;
  speedMs?: number;
  maxLength?: number;
  className?: string;
}

export function TelegraphBio({
  text,
  speedMs = 28,
  maxLength = 400,
  className = "",
}: TelegraphBioProps) {
  const textSpanRef = useRef<HTMLSpanElement | null>(null);
  const cursorRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = textSpanRef.current;
    const cursor = cursorRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches || text.length > maxLength || text.length === 0) {
      el.textContent = text;
      cursor?.classList.add("invisible");
      return;
    }

    let index = 0;
    let lastTick = 0;
    let rafId = 0;
    const tickMs = Math.max(speedMs, 40);
    const charsPerTick = Math.max(1, Math.round(tickMs / speedMs) + 1);
    el.textContent = "";
    cursor?.classList.remove("invisible");

    const step = (timestamp: number) => {
      if (lastTick === 0) {
        lastTick = timestamp;
      }

      if (timestamp - lastTick >= tickMs) {
        const elapsedTicks = Math.max(1, Math.floor((timestamp - lastTick) / tickMs));
        lastTick = timestamp;
        index = Math.min(text.length, index + elapsedTicks * charsPerTick);
        el.textContent = text.slice(0, index);

        if (index >= text.length) {
          cursor?.classList.add("invisible");
          return;
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [text, speedMs, maxLength]);

  return (
    <span className={`grid ${className}`}>
      <span
        aria-hidden="true"
        className="invisible col-start-1 row-start-1 select-none"
      >
        {text}
      </span>
      <span className="col-start-1 row-start-1">
        <span ref={textSpanRef}>{text}</span>
        <span
          ref={cursorRef}
          aria-hidden="true"
          className="invisible ml-1 inline-block h-[1em] w-[0.55em] translate-y-[0.12em] animate-pulse bg-[#D99B43]"
        />
      </span>
    </span>
  );
}
