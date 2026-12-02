"use client";

import { useEffect, useState } from "react";

const KEY = "portfolio-mono";

export function ColourToggle() {
  const [mono, setMono] = useState(false);

  // Read saved choice after mount to avoid hydration mismatch
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      try {
        setMono(localStorage.getItem(KEY) === "1");
      } catch {
        // storage blocked: keep default
      }
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  // Single source of truth: attribute on <html> drives the CSS filter
  useEffect(() => {
    document.documentElement.dataset.mono = mono ? "true" : "false";
  }, [mono]);

  function toggle() {
    const next = !mono;
    setMono(next);
    try {
      localStorage.setItem(KEY, next ? "1" : "0");
    } catch {
      // storage blocked: toggle still works for this visit
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={mono}
      className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--fg)] transition-colors hover:text-[var(--ember)] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--sand)] cursor-pointer"
    >
      {mono ? "Mono" : "Colour"}
    </button>
  );
}
