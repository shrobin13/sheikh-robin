"use client";

import { useEffect, useRef } from "react";
import { useAppReducedMotion } from "@/lib/reduced-motion";

export default function AshCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useAppReducedMotion();

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(devicePixelRatio || 1, 2);
    const n = innerWidth < 768 ? 40 : 75;
    let w = 0;
    let h = 0;
    let raf = 0;

    const ps = Array.from({ length: n }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.3 + 0.4,
      vy: Math.random() * 0.00006 + 0.00003,
      vx: (Math.random() - 0.5) * 0.00004,
      a: Math.random() * 0.35 + 0.12,
      ph: Math.random() * 6.28,
    }));

    const size = () => {
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        if (!reduce) {
          p.y -= p.vy * 16;
          p.x += p.vx * 16 + Math.sin(t / 2000 + p.ph) * 0.00005;
          if (p.y < -0.02) {
            p.y = 1.02;
            p.x = Math.random();
          }
        }
        ctx.fillStyle =
          p.y > 0.62
            ? `rgba(255,170,110,${p.a})`
            : `rgba(242,233,220,${p.a * 0.7})`;
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r, 0, 6.283);
        ctx.fill();
      }
      if (!reduce && !document.hidden) raf = requestAnimationFrame(draw);
    };

    const onVis = () => {
      if (!document.hidden && !reduce) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(draw);
      }
    };

    size();
    addEventListener("resize", size);
    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", size);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reduce]);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />;
}
