"use client";

import { useEffect, useLayoutEffect, useState } from "react";

interface TelegraphBioProps {
  text: string;
  speedMs?: number;
  maxLength?: number;
  className?: string;
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function TelegraphBio({
  text,
  speedMs = 28,
  maxLength = 400,
  className = "",
}: TelegraphBioProps) {
  const [charCount, setCharCount] = useState(text.length);
  const [isTyping, setIsTyping] = useState(false);

  useIsomorphicLayoutEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches || text.length > maxLength || text.length === 0) {
      return;
    }

    let index = 0;
    setCharCount(0);
    setIsTyping(true);

    const intervalId = window.setInterval(() => {
      index += 1;
      setCharCount(index);

      if (index >= text.length) {
        window.clearInterval(intervalId);
        setIsTyping(false);
      }
    }, speedMs);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [text, speedMs, maxLength]);

  const visibleText = text.slice(0, charCount);

  return (
    <span className={`grid ${className}`}>
      <span
        aria-hidden="true"
        className="invisible col-start-1 row-start-1 select-none"
      >
        {text}
      </span>
      <span className="col-start-1 row-start-1">
        {visibleText}
        {isTyping && (
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-[1em] w-[0.55em] translate-y-[0.12em] animate-pulse bg-[#D99B43]"
          />
        )}
      </span>
    </span>
  );
}
