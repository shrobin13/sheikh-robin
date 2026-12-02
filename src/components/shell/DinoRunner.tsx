"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useAppReducedMotion } from "@/lib/reduced-motion";

type Obstacle = { x: number; w: number; h: number; rock: boolean };
type Game = {
  state: "idle" | "running" | "over";
  y: number;
  vy: number;
  ground: boolean;
  dist: number;
  speed: number;
  next: number;
  obs: Obstacle[];
  score: number;
  overAt: number;
};

const GROUND_INSET = 1; // ground line sits on the canvas bottom edge
const GRAVITY = 2600;
const JUMP_V = -840;
const BASE_SPEED = 300;
const MAX_SPEED = 640;
const DINO_W = 34;
const DINO_H = 40;

const fresh = (): Game => ({
  state: "idle",
  y: 0,
  vy: 0,
  ground: true,
  dist: 0,
  speed: BASE_SPEED,
  next: 260,
  obs: [],
  score: 0,
  overAt: 0,
});

const MSG: Record<Game["state"], string> = {
  idle: "Offline runner · Press space or tap to start",
  running: "Offline runner · Press space or tap to jump",
  over: "Offline runner · Game over",
};

export function DinoRunner() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gRef = useRef<Game>(fresh());
  const bestRef = useRef(0);
  const reduce = useAppReducedMotion();
  const [status, setStatus] = useState<Game["state"]>("idle");

  function begin(): Game {
    gRef.current = { ...fresh(), state: "running" };
    setStatus("running");
    return gRef.current;
  }

  function act() {
    let g = gRef.current;
    if (g.state === "over") {
      if (performance.now() - g.overAt < 400) return;
      g = begin();
    } else if (g.state === "idle") {
      g = begin();
    }
    if (g.ground) {
      g.vy = JUMP_V;
      g.ground = false;
    }
  }

  function onKeyDown(e: KeyboardEvent<HTMLCanvasElement>) {
    if (e.key === " " || e.key === "ArrowUp" || e.key === "Enter") {
      e.preventDefault();
      act();
    }
  }

  useEffect(() => {
    if (reduce) return;
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0;
    let H = 0;
    let raf = 0;
    let prev = 0;
    let visible = true;

    const resize = () => {
      W = wrap.clientWidth;
      H = wrap.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    const io = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
    });
    io.observe(wrap);

    const groundY = () => H - GROUND_INSET;

    const update = (dt: number) => {
      const g = gRef.current;
      if (g.state !== "running") return;

      g.speed = Math.min(MAX_SPEED, BASE_SPEED + g.dist * 0.03);
      g.dist += g.speed * dt;
      g.score = Math.floor(g.dist / 10);

      if (!g.ground) {
        g.vy += GRAVITY * dt;
        g.y += g.vy * dt;
        if (g.y >= 0) {
          g.y = 0;
          g.vy = 0;
          g.ground = true;
        }
      }

      g.next -= g.speed * dt;
      if (g.next <= 0) {
        const rock = Math.random() < 0.25;
        g.obs.push({
          x: W + 20,
          w: rock ? 26 : 14 + Math.random() * 10,
          h: rock ? 16 : 34 + Math.random() * 22,
          rock,
        });
        g.next = g.speed * 0.75 + 150 + Math.random() * 180;
      }
      for (const o of g.obs) o.x -= g.speed * dt;
      g.obs = g.obs.filter((o) => o.x + o.w > -20);

      const dx = W * 0.1 + 6;
      const dw = DINO_W - 12;
      const dTop = groundY() + g.y - DINO_H + 8;
      const dh = DINO_H - 12;
      for (const o of g.obs) {
        const oTop = groundY() - o.h;
        if (dx < o.x + o.w && dx + dw > o.x && dTop + dh > oTop) {
          g.state = "over";
          g.overAt = performance.now();
          bestRef.current = Math.max(bestRef.current, g.score);
          setStatus("over");
          return;
        }
      }
    };

    const draw = (t: number) => {
      const g = gRef.current;
      const gy = groundY();
      ctx.clearRect(0, 0, W, H);

      ctx.fillStyle = "rgba(242,233,220,0.25)";
      ctx.fillRect(0, gy, W, 1);
      ctx.fillStyle = "rgba(201,166,107,0.35)";
      const off = g.dist % 40;
      for (let x = -off; x < W; x += 40) ctx.fillRect(x, gy - 6, 6, 1); // ticks above the line, inside the canvas

      for (const o of g.obs) {
        const top = gy - o.h;
        if (o.rock) {
          ctx.fillStyle = "#6B5344";
          ctx.beginPath();
          ctx.ellipse(
            o.x + o.w / 2,
            gy - o.h / 2,
            o.w / 2,
            o.h / 2,
            0,
            0,
            Math.PI * 2
          );
          ctx.fill();
        } else {
          ctx.fillStyle = "#4D3629";
          ctx.fillRect(o.x, top, o.w, o.h);
          ctx.fillRect(o.x - 6, top + o.h * 0.4, 6, 8);
          ctx.fillRect(o.x + o.w, top + o.h * 0.3, 6, 8);
          ctx.fillStyle = "rgba(226,85,45,0.85)";
          ctx.fillRect(o.x, top, 2, o.h);
        }
      }

      const x = Math.round(W * 0.1);
      const bottom = gy + g.y;
      const legA = g.ground ? Math.floor(t / 110) % 2 === 0 : true;
      ctx.fillStyle = "#F2E9DC";
      ctx.fillRect(x, bottom - 30, 30, 20);
      ctx.fillRect(x + 14, bottom - 40, 20, 14);
      ctx.beginPath();
      ctx.moveTo(x, bottom - 26);
      ctx.lineTo(x - 9, bottom - 20);
      ctx.lineTo(x, bottom - 14);
      ctx.fill();
      ctx.fillRect(x + 6, bottom - (legA ? 10 : 7), 6, legA ? 10 : 7);
      ctx.fillRect(x + 18, bottom - (legA ? 7 : 10), 6, legA ? 7 : 10);
      ctx.fillStyle = "#E2552D";
      ctx.fillRect(x + 28, bottom - 37, 3, 3);

      ctx.textAlign = "right";
      ctx.font = '12px "JetBrains Mono", ui-monospace, monospace';
      ctx.fillStyle = "rgba(242,233,220,0.6)";
      ctx.fillText(
        `SCORE ${String(g.score).padStart(5, "0")}   BEST ${String(
          bestRef.current
        ).padStart(5, "0")}`,
        W - 8,
        20
      );

      if (g.state === "over") {
        ctx.save();
        ctx.textAlign = "center";

        // Soft dark backdrop so text stays crisp over the bright sun
        const bgGrad = ctx.createRadialGradient(
          W / 2,
          H * 0.44,
          12,
          W / 2,
          H * 0.44,
          170
        );
        bgGrad.addColorStop(0, "rgba(11, 10, 9, 0.72)");
        bgGrad.addColorStop(1, "rgba(11, 10, 9, 0)");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(W / 2 - 180, H * 0.44 - 64, 360, 128);

        ctx.shadowColor = "rgba(11, 10, 9, 0.9)";
        ctx.shadowBlur = 12;
        ctx.fillStyle = "#F2E9DC";
        ctx.font = '40px "Instrument Serif", Georgia, serif';
        ctx.fillText("Game over", W / 2, H * 0.4);

        ctx.font = '12px "JetBrains Mono", ui-monospace, monospace';
        ctx.fillStyle = "#E2552D";
        ctx.fillText("SPACE OR TAP TO RESTART", W / 2, H * 0.4 + 28);
        ctx.restore();
      }
      ctx.textAlign = "left";
    };

    const frame = (t: number) => {
      const dt = prev ? Math.min(0.05, (t - prev) / 1000) : 0;
      prev = t;
      if (visible && W > 0) {
        update(dt);
        draw(t);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [reduce]);

  if (reduce) {
    return (
      <section aria-label="Offline runner" className="py-6">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--mut)]">
          Runner paused: reduced motion is on.
        </p>
      </section>
    );
  }

  return (
    <section aria-label="Offline runner" className="relative">
      <p
        aria-live="polite"
        className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-[var(--mut)]"
      >
        {MSG[status]}
      </p>
      <div ref={wrapRef} className="relative h-[180px] w-full">
        <canvas
          ref={canvasRef}
          tabIndex={0}
          role="application"
          aria-label="Dino runner. Press space or tap to jump."
          onKeyDown={onKeyDown}
          onPointerDown={() => act()}
          style={{ touchAction: "manipulation" }}
          className="block h-full w-full cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--sand)]"
        />
      </div>
    </section>
  );
}
