"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { useAppReducedMotion } from "@/lib/reduced-motion";

interface AshParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  opacity: number;
  phase: number;
}

function AshCanvas({ reducedMotion }: { reducedMotion: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const count = 48;
    const particles: AshParticle[] = Array.from({ length: count }, (_, i) => ({
      x: ((i * 73) % 100) * 0.01 * width,
      y: ((i * 41) % 100) * 0.01 * height,
      size: 1 + (i % 3) * 0.6,
      speedY: 10 + (i % 7) * 3.5,
      driftX: ((i % 5) - 2) * 4,
      opacity: 0.14 + (i % 4) * 0.08,
      phase: i * 0.7,
    }));

    let rafId = 0;
    let isVisible = !document.hidden;
    let lastTime = performance.now();

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting) && !document.hidden;
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const onVisibility = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (isVisible) {
        ctx.clearRect(0, 0, width, height);
        const t = now * 0.001;

        for (const p of particles) {
          p.y -= p.speedY * dt;
          p.x += Math.sin(t * 0.6 + p.phase) * p.driftX * dt;

          if (p.y < -10) {
            p.y = height + 10;
            p.x = (p.x + width * 0.37) % width;
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;

          ctx.fillStyle = `rgba(242, 233, 220, ${p.opacity})`;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", resize);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-1"
    />
  );
}

export function EmberHorizon() {
  const reducedMotion = useAppReducedMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -72]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0B0A09]"
    >
      <motion.div
        style={reducedMotion ? undefined : { y }}
        className="absolute inset-x-0 top-[58vh] will-change-transform"
      >
        {/* Warm sun glow sitting on the horizon line, drifting slowly over ~30s */}
        <motion.div
          animate={
            reducedMotion
              ? undefined
              : { x: ["-3%", "3%", "-3%"], opacity: [0.9, 1, 0.9] }
          }
          transition={
            reducedMotion
              ? undefined
              : { duration: 30, repeat: Infinity, ease: "easeInOut" }
          }
          className="pointer-events-none absolute left-1/2 -top-40 h-72 w-[78vw] max-w-4xl -translate-x-1/2 will-change-transform"
          style={{
            background:
              "radial-gradient(ellipse at 50% 72%, rgba(226, 85, 45, 0.13) 0%, rgba(201, 166, 107, 0.08) 42%, transparent 74%)",
          }}
        />

        {/* Thin ember horizon line */}
        <div
          className="relative h-px w-full opacity-55"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(201,166,107,0.18) 18%, rgba(226,85,45,0.7) 50%, rgba(201,166,107,0.18) 82%, transparent 100%)",
          }}
        />
        {/* Soft warm atmospheric glow beneath the horizon */}
        <div
          className="h-64 w-full -mt-12 opacity-30"
          style={{
            background:
              "radial-gradient(60% 55% at 50% 18%, rgba(226, 85, 45, 0.24) 0%, rgba(201, 166, 107, 0.06) 45%, transparent 75%)",
          }}
        />
      </motion.div>

      <AshCanvas reducedMotion={reducedMotion} />
    </div>
  );
}
