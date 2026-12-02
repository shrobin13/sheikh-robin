"use client";

import { useRef } from "react";
import { useCanvasLoop } from "./use-canvas-loop";

interface DustStormCanvasProps {
  className?: string;
}

interface DustParticle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  opacity: number;
  phase: number;
}

export function DustStormCanvas({ className = "" }: DustStormCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<DustParticle[]>([]);

  useCanvasLoop({
    canvasRef,
    frameIntervalMs: 33,
    onResize: (_ctx, width, height) => {
      const count = Math.max(18, Math.min(48, Math.floor((width * height) / 14000)));
      particlesRef.current = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 1.1 + Math.random() * 1.8,
        vx: 0.35 + Math.random() * 0.65,
        vy: -0.08 + Math.random() * 0.16,
        opacity: 0.15 + Math.random() * 0.1,
        phase: Math.random() * Math.PI * 2,
      }));
    },
    onFrame: (ctx, width, height, timestamp) => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy + Math.sin(timestamp * 0.0012 + p.phase) * 0.12;

        if (p.x > width + p.radius) {
          p.x = -p.radius;
          p.y = Math.random() * height;
        }
        if (p.y < -p.radius) p.y = height + p.radius;
        if (p.y > height + p.radius) p.y = -p.radius;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(217, 155, 67, ${p.opacity.toFixed(3)})`;
        ctx.fill();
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
