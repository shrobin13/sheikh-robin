"use client";

import { useRef } from "react";
import { useCanvasLoop } from "./use-canvas-loop";

interface FrontierMatrixRainProps {
  variant?: "parchment" | "denim";
  className?: string;
}

export const TOKENS = [
  "·",
  "—",
  "0",
  "1",
  "{",
  "}",
  "=>",
  ";",
  "/",
  "◆",
  "◇",
  "▲",
  "+",
  "✕",
];

const PALETTES = {
  parchment: {
    colors: [
      "rgba(184, 74, 50, 0.26)", // Terracotta
      "rgba(217, 155, 67, 0.28)", // Desert Ochre
      "rgba(63, 98, 77, 0.24)", // Sage
    ],
    fade: "rgba(244, 234, 213, 0.14)",
  },
  denim: {
    colors: [
      "rgba(217, 155, 67, 0.42)", // Ochre
      "rgba(224, 122, 95, 0.36)", // Warm Terracotta
      "rgba(244, 234, 213, 0.25)", // Parchment highlight
    ],
    fade: "rgba(36, 54, 77, 0.16)",
  },
} as const;

export function FrontierMatrixRain({
  variant = "parchment",
  className = "",
}: FrontierMatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dropsRef = useRef<number[]>([]);
  const speedsRef = useRef<number[]>([]);
  const palette = PALETTES[variant];
  const fontSize = 14;
  const columnWidth = 22;

  useCanvasLoop({
    canvasRef,
    frameIntervalMs: 45,
    onResize: (_ctx, width) => {
      const cols = Math.max(1, Math.floor(width / columnWidth));
      dropsRef.current = Array.from({ length: cols }, () => Math.random() * -30);
      speedsRef.current = Array.from(
        { length: cols },
        () => 0.18 + Math.random() * 0.22,
      );
    },
    onFrame: (ctx, width, height) => {
      const drops = dropsRef.current;
      const speeds = speedsRef.current;

      ctx.fillStyle = palette.fade;
      ctx.fillRect(0, 0, width, height);
      ctx.font = `600 ${fontSize}px var(--font-geist-mono), ui-monospace, monospace`;

      for (let i = 0; i < drops.length; i++) {
        const y = drops[i] * fontSize;
        if (y > 0 && y < height + fontSize) {
          const token = TOKENS[Math.floor(Math.random() * TOKENS.length)];
          ctx.fillStyle = palette.colors[i % palette.colors.length];
          ctx.fillText(token, i * columnWidth, y);
        }

        drops[i] += speeds[i];
        if (y > height && Math.random() > 0.965) {
          drops[i] = Math.random() * -8;
        }
      }
    },
  });

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
