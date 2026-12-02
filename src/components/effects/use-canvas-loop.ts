"use client";

import { useEffect, useRef } from "react";

interface UseCanvasLoopOptions {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  frameIntervalMs: number;
  onResize: (ctx: CanvasRenderingContext2D, width: number, height: number) => void;
  onFrame: (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    timestamp: number,
  ) => void;
}

export function useCanvasLoop({
  canvasRef,
  frameIntervalMs,
  onResize,
  onFrame,
}: UseCanvasLoopOptions) {
  const onResizeRef = useRef(onResize);
  const onFrameRef = useRef(onFrame);

  useEffect(() => {
    onResizeRef.current = onResize;
    onFrameRef.current = onFrame;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    let width = 0;
    let height = 0;
    let isVisible = true;
    let rafId = 0;
    let lastTick = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      onResizeRef.current(ctx, width, height);
    };

    resize();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);

    window.addEventListener("resize", resize);

    const draw = (timestamp: number) => {
      rafId = window.requestAnimationFrame(draw);

      if (!isVisible) return;
      if (timestamp - lastTick < frameIntervalMs) return;
      lastTick = timestamp;

      onFrameRef.current(ctx, width, height, timestamp);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      observer.disconnect();
    };
  }, [canvasRef, frameIntervalMs]);
}
