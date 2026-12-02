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
    let isPageVisible = !document.hidden;
    let rafId = 0;
    let lastTick = 0;

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const draw = (timestamp: number) => {
      if (!isVisible || !isPageVisible || width <= 0 || height <= 0) {
        rafId = 0;
        return;
      }

      rafId = window.requestAnimationFrame(draw);

      if (timestamp - lastTick < frameIntervalMs) return;
      lastTick = timestamp;

      onFrameRef.current(ctx, width, height, timestamp);
    };

    const syncLoop = () => {
      if (isVisible && isPageVisible && width > 0 && height > 0) {
        if (rafId === 0) {
          rafId = window.requestAnimationFrame(draw);
        }
      } else {
        stopLoop();
      }
    };

    const applySize = (nextWidth: number, nextHeight: number) => {
      if (nextWidth === width && nextHeight === height) return;
      width = nextWidth;
      height = nextHeight;

      if (width <= 0 || height <= 0) {
        syncLoop();
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      onResizeRef.current(ctx, width, height);
      syncLoop();
    };

    const parent = canvas.parentElement;
    if (!parent) return;

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      applySize(entry.contentRect.width, entry.contentRect.height);
    });
    resizeObserver.observe(parent);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        syncLoop();
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(canvas);

    const onVisibilityChange = () => {
      isPageVisible = !document.hidden;
      syncLoop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [canvasRef, frameIntervalMs]);
}
