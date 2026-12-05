"use client";

import {
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
  useInView,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import Link from "next/link";
import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { ProjectMeta } from "@/lib/content";
import { getLenis } from "@/lib/lenis";
import { useAppReducedMotion } from "@/lib/reduced-motion";

const NAV_H = 64;
const EASE = [0.16, 1, 0.3, 1] as const;

function buildScrollStops(count: number) {
  const n = Math.max(count, 1);
  if (n === 1) {
    return {
      steps: [0.2, 1],
      stepIdx: [0, 0],
      jumpStops: [0.5],
    };
  }
  const steps: number[] = [];
  const stepIdx: number[] = [];
  const jumpStops: number[] = [];
  const span = 0.8 / n;
  for (let i = 0; i < n; i++) {
    const start = 0.2 + i * span;
    const hold = i === n - 1 ? 1 : start + span * 0.55;
    steps.push(Number(start.toFixed(4)), Number(hold.toFixed(4)));
    stepIdx.push(i, i);
    jumpStops.push(Number(((start + hold) / 2).toFixed(4)));
  }
  return { steps, stepIdx, jumpStops };
}

function subscribeResize(cb: () => void) {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
}

function getViewportSnapshot(): string {
  return `${document.documentElement.clientWidth}x${window.innerHeight}`;
}

const REEL_META: Record<
  string,
  { count: number; layers: [string, string[]][] }
> = {
  notekoi: {
    count: 15,
    layers: [
      ["CLIENT", ["Next.js", "Kotlin"]],
      ["SERVICE", ["Express", "JWT & RBAC"]],
      ["DATA", ["PostgreSQL", "Redis"]],
    ],
  },
  gearup: {
    count: 10,
    layers: [
      ["INTERFACE", ["Next.js", "React"]],
      ["STATE & AUTH", ["TanStack", "JWT & RBAC"]],
      ["PLATFORM", ["Stripe", "Vercel"]],
    ],
  },
  fecpc: {
    count: 10,
    layers: [
      ["INTERFACE", ["Next.js", "Tailwind"]],
      ["SERVICE", ["NestJS", "REST APIs"]],
      ["DATA", ["PostgreSQL"]],
    ],
  },
  proedge: {
    count: 10,
    layers: [
      ["STOREFRONT", ["React", "Next.js"]],
      ["STATE & PAY", ["TanStack", "Stripe"]],
      ["PLATFORM", ["Express", "Directus"]],
    ],
  },
  ledgerlens: {
    count: 2,
    layers: [["LANGUAGES", ["Kotlin", "Java"]]],
  },
};

const cardListVariants: Variants = {
  off: {},
  on: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const fadeRiseVariants: Variants = {
  off: { opacity: 0.2, y: 24 },
  on: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const maskVariants: Variants = {
  off: { y: "105%" },
  on: { y: "0%", transition: { duration: 0.9, ease: EASE } },
};

function ReelArtwork({
  layers,
  live,
}: {
  layers: [string, string[]][];
  live: boolean;
}) {
  const colW = 360 / Math.max(layers.length, 1);

  return (
    <svg viewBox="0 0 360 220" aria-hidden="true">
      {layers.slice(1).map((_, idx) => {
        const x1 = colW * idx + colW / 2 + 49;
        const x2 = colW * (idx + 1) + colW / 2 - 49;
        return (
          <g key={idx}>
            <m.path
              d={`M${x1} 110H${x2}`}
              stroke="#ff7a3d"
              variants={{
                off: { opacity: 0 },
                on: {
                  opacity: 0.8,
                  transition: { delay: 0.5 + idx * 0.2 },
                },
              }}
            />
            {live && (
              <m.circle
                cx={x1}
                cy="110"
                r="3.5"
                fill="#ffd2a6"
                animate={{ x: [0, x2 - x1], opacity: [0, 1, 0] }}
                transition={{
                  duration: 1.1,
                  delay: idx * 0.55,
                  repeat: Infinity,
                  repeatDelay: 0.5,
                }}
              />
            )}
          </g>
        );
      })}

      {layers.map(([layerName, items], colIdx) => {
        const cx = colW * colIdx + colW / 2;
        return (
          <m.g
            key={layerName}
            variants={{
              off: { opacity: 0.2, y: 30 },
              on: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.8,
                  delay: 0.2 + colIdx * 0.18,
                  ease: EASE,
                },
              },
            }}
          >
            <text
              x={cx}
              y="22"
              textAnchor="middle"
              fill="#e8b872"
              fontSize="9"
              letterSpacing="1.6"
            >
              {layerName}
            </text>
            {items.map((item, rowIdx) => {
              const y = 110 + (rowIdx - (items.length - 1) / 2) * 62 - 22;
              return (
                <g key={item}>
                  <rect
                    x={cx - 49}
                    y={y}
                    width="98"
                    height="44"
                    fill="#170d08"
                    stroke="#8a4524"
                  />
                  <text
                    x={cx}
                    y={y + 26}
                    textAnchor="middle"
                    fill="#f3eadc"
                    fontSize="11"
                  >
                    {item}
                  </text>
                </g>
              );
            })}
          </m.g>
        );
      })}
    </svg>
  );
}

function ReelCard({
  project,
  index,
  total,
  live,
  shown,
}: {
  project: ProjectMeta;
  index: number;
  total: number;
  live: boolean;
  shown: boolean;
}) {
  const meta = REEL_META[project.slug] ?? {
    count: project.stack.length,
    layers: [["STACK", project.stack.slice(0, 3)]],
  };

  return (
    <m.article
      className="rl-card"
      variants={cardListVariants}
      initial="off"
      animate={shown ? "on" : "off"}
    >
      <div className="rl-info">
        <m.p variants={fadeRiseVariants} className="rl-num">
          REEL {String(index + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </m.p>

        <h3>
          <span>
            <m.span variants={maskVariants}>{project.shortTitle}</m.span>
          </span>
        </h3>

        <m.p
          variants={fadeRiseVariants}
          className={project.outcome ? "rl-outcome" : "rl-outcome rl-pending"}
        >
          {project.outcome || "Outcome line pending"}
        </m.p>

        <m.p variants={fadeRiseVariants} className="rl-meta">
          {meta.count} SKILLS ON SCREEN
        </m.p>

        <m.div variants={fadeRiseVariants}>
          <Link href={`/work/${project.slug}`} className="rl-open">
            OPEN CASE STUDY →
          </Link>
        </m.div>
      </div>

      <div className="rl-art">
        <ReelArtwork layers={meta.layers} live={live} />
      </div>
    </m.article>
  );
}

function ReelHeading() {
  return (
    <m.div
      className="rl-heading"
      variants={cardListVariants}
      initial="off"
      whileInView="on"
      viewport={{ once: true }}
    >
      <m.p variants={fadeRiseVariants}>SCENE 02 · WORK</m.p>
      <h2 aria-label="Selected reels.">
        {["Selected", "reels."].map((word) => (
          <span key={word} aria-hidden="true">
            <m.span variants={maskVariants}>{word}</m.span>
          </span>
        ))}
      </h2>
      <m.i
        variants={{
          off: { scaleX: 0 },
          on: {
            scaleX: 1,
            transition: { duration: 1.2, delay: 0.5, ease: EASE },
          },
        }}
        aria-hidden="true"
      />
      <m.small variants={fadeRiseVariants}>SCROLL TO ROLL THE FILM</m.small>
    </m.div>
  );
}

function ReelSlot({
  index,
  activeIndex,
  width,
  children,
}: {
  index: number;
  activeIndex: MotionValue<number>;
  width: number;
  children: React.ReactNode;
}) {
  const dist = useTransform(activeIndex, (v) => Math.min(Math.abs(v - index), 1));
  const scale = useTransform(dist, [0, 1], [1, 0.82]);
  const opacity = useTransform(dist, [0, 1], [1, 0.3]);

  return (
    <m.div className="rl-slot" style={{ width, scale, opacity }}>
      {children}
    </m.div>
  );
}

function PinnedReels({
  projects,
  vw,
  vh,
}: {
  projects: ProjectMeta[];
  vw: number;
  vh: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const inView = useInView(trackRef);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: [`start ${NAV_H}px`, "end end"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.0005,
  });

  const [current, setCurrent] = useState(-1);
  const [flashKey, setFlashKey] = useState(0);
  const currentRef = useRef(-1);
  const jumpingRef = useRef(false);
  const { steps, stepIdx, jumpStops } = useMemo(
    () => buildScrollStops(projects.length),
    [projects.length]
  );
  const activeIndex = useTransform(smooth, steps, stepIdx);

  useMotionValueEvent(smooth, "change", (latest) => {
    const next = latest < 0.16 ? -1 : Math.round(activeIndex.get());
    if (next !== currentRef.current) {
      currentRef.current = next;
      setCurrent(next);
      if (next >= 0 && !jumpingRef.current) {
        setFlashKey((k) => k + 1);
      }
    }
  });

  const stageH = vh - NAV_H;
  const cardW = Math.min(vw * 0.74, (stageH - 220) * 2.2, 1040);
  const stride = cardW + 48;

  const rowX = useTransform(activeIndex, (v) => (vw - cardW) / 2 - v * stride);
  const stripX = useTransform(smooth, [0.08, 0.2], [vw, 0]);
  const titleScale = useTransform(smooth, [0, 0.17], [1, 2.6]);
  const titleOpacity = useTransform(smooth, [0.04, 0.15], [1, 0]);
  const topBarY = useTransform(smooth, [0, 0.14], ["-100%", "0%"]);
  const bottomBarY = useTransform(smooth, [0, 0.14], ["100%", "0%"]);
  const hudOpacity = useTransform(smooth, [0.14, 0.2], [0, 1]);
  const beamX = useTransform(smooth, [0, 1], [-vw * 0.25, vw * 0.25]);

  const jumpTo = (idx: number, immediate = false) => {
    const el = trackRef.current;
    if (!el) return;
    const startTop = el.getBoundingClientRect().top + window.scrollY - NAV_H;
    const stop = jumpStops[idx] ?? jumpStops[0] ?? 0.25;
    const targetY = startTop + stop * (el.offsetHeight - stageH);
    jumpingRef.current = true;
    window.setTimeout(() => {
      jumpingRef.current = false;
    }, immediate ? 100 : 1200);
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(targetY, { immediate });
      return;
    }
    window.scrollTo({ top: targetY, behavior: immediate ? "auto" : "smooth" });
  };

  return (
    <div
      ref={trackRef}
      style={{
        height: stageH * Math.max(projects.length + 2, 3),
        position: "relative",
      }}
    >
      <div className="rl-stage" style={{ top: NAV_H, height: stageH }}>
        <m.div
          className="rl-beam"
          style={{ x: beamX }}
          aria-hidden="true"
        />

        <m.div
          className="rl-title"
          style={{ scale: titleScale, opacity: titleOpacity }}
        >
          <ReelHeading />
        </m.div>

        <m.div className="rl-strip" style={{ x: stripX }}>
          <m.div className="rl-row" style={{ x: rowX }}>
            {projects.map((project, idx) => (
              <ReelSlot
                key={project.slug}
                index={idx}
                activeIndex={activeIndex}
                width={cardW}
              >
                <div
                  style={{ height: "100%" }}
                  onFocus={(e) => {
                    if (
                      current !== idx &&
                      e.target instanceof HTMLElement &&
                      e.target.matches(":focus-visible")
                    ) {
                      jumpTo(idx, true);
                    }
                  }}
                >
                  <ReelCard
                    project={project}
                    index={idx}
                    total={projects.length}
                    shown={current >= 0}
                    live={current === idx && inView}
                  />
                </div>
              </ReelSlot>
            ))}
          </m.div>
        </m.div>

        {flashKey > 0 && current >= 0 && (
          <m.div
            key={flashKey}
            className="rl-flash"
            aria-hidden="true"
            initial={{ opacity: 0.16 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
          />
        )}

        <m.div className="rl-bar rl-bartop" style={{ y: topBarY }}>
          <span>SCENE 02 · WORK</span>
          <Link href="/work">ALL PROJECTS ({projects.length}) →</Link>
        </m.div>

        <m.div className="rl-bar rl-barbottom" style={{ y: bottomBarY }}>
          <m.div className="rl-hud" style={{ opacity: hudOpacity }}>
            {projects.map((project, idx) => (
              <button
                key={project.slug}
                type="button"
                aria-current={current === idx}
                onClick={() => jumpTo(idx)}
              >
                {project.shortTitle}
              </button>
            ))}
          </m.div>
          <m.i
            className="rl-progress"
            style={{ scaleX: smooth }}
            aria-hidden="true"
          />
        </m.div>
      </div>
    </div>
  );
}

function StackedReel({
  project,
  index,
  total,
}: {
  project: ProjectMeta;
  index: number;
  total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInView(ref, { amount: 0.3, once: true });
  const live = useInView(ref, { amount: 0.5 });
  const reduce = useAppReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);

  return (
    <m.div ref={ref} style={{ scale: reduce ? 1 : scale }}>
      <ReelCard
        project={project}
        index={index}
        total={total}
        shown={shown}
        live={live && !reduce}
      />
    </m.div>
  );
}

export function FilmStrip({ projects }: { projects: ProjectMeta[] }) {
  const viewport = useSyncExternalStore(
    subscribeResize,
    getViewportSnapshot,
    () => "0x0"
  );
  const reduce = useAppReducedMotion();
  const [vw, vh] = viewport.split("x").map(Number);
  const pinned = vw >= 900 && vh >= 600 && !reduce;

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <section id="work" className="rl" data-scene="SCENE 02" aria-label="Selected work">
          <style>{CSS}</style>
          {pinned ? (
            <PinnedReels projects={projects} vw={vw} vh={vh} />
          ) : (
            <div className="rl-stack">
              <ReelHeading />
              {projects.map((project, idx) => (
                <StackedReel
                  key={project.slug}
                  project={project}
                  index={idx}
                  total={projects.length}
                />
              ))}
              <Link href="/work" className="rl-open">
                ALL PROJECTS ({projects.length}) →
              </Link>
            </div>
          )}
        </section>
      </MotionConfig>
    </LazyMotion>
  );
}

const CSS = `
.rl{position:relative;background:transparent;color:#f3eadc;font-family:var(--font-jetbrains-mono),'JetBrains Mono',ui-monospace,monospace;--serif:var(--font-instrument-serif),'Instrument Serif',Georgia,serif}
.rl *{box-sizing:border-box;margin:0;padding:0}
.rl-stage{position:sticky;overflow:hidden;background:transparent}
.rl-beam{position:absolute;inset:-10% 10%;background:radial-gradient(ellipse at 50% 100%,rgba(232,98,44,.28),transparent 62%);pointer-events:none}
html[data-mono='true'] .rl-beam{filter:grayscale(1)}
.rl-title{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none}
.rl-heading{display:flex;flex-direction:column;align-items:center;gap:20px;text-align:center}
.rl-heading p,.rl-heading small{font-size:12px;letter-spacing:.32em;color:#e8b872}
.rl h2{display:flex;flex-wrap:wrap;justify-content:center;column-gap:.22em;font:400 clamp(52px,8vw,120px)/1 var(--serif)}
.rl h2>span,.rl h3>span{display:inline-block;overflow:hidden;padding-bottom:.12em!important}.rl h2>span>span,.rl h3>span>span{display:inline-block}
.rl-heading i{display:block;width:180px;height:1px;background:#ff7a3d}
.rl-strip{position:absolute;inset:0;display:flex;align-items:center;pointer-events:none}
.rl-row{display:flex;gap:48px;pointer-events:auto}
.rl-slot{flex:none;aspect-ratio:2.2/1;min-height:360px}
.rl-card{height:100%;display:flex;flex-wrap:wrap;align-items:center;gap:20px;padding:30px clamp(20px,3vw,40px)!important;background:rgba(12,8,6,0.78);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-block:12px dotted #4a3a2e;outline:1px solid #3a2c22;overflow:hidden}
.rl-info{flex:1 1 250px;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:14px}
.rl-art{flex:1.3 1 260px;min-width:0}.rl-art svg{display:block;width:100%;height:auto;font-family:inherit}
.rl-num,.rl-meta{font-size:11px;letter-spacing:.24em;color:#e8b872}
.rl h3{font:400 clamp(44px,5vw,76px)/1 var(--serif)}
.rl-outcome{font:italic 22px/1.35 var(--serif);color:#e6d9c6}
.rl-open{display:inline-flex;align-items:center;min-height:44px;font-size:12px;letter-spacing:.18em;color:#ffb46b;text-decoration:none}
.rl .rl-pending{color:#a89e90}
.rl-flash{position:absolute;inset:0;background:#ffb46b;pointer-events:none;mix-blend-mode:soft-light}
.rl-bar{position:absolute;left:0;right:0;height:64px;background:rgba(8,7,6,0.88);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:0 clamp(20px,6vw,96px)!important;font-size:11px;letter-spacing:.24em;color:#e8b872}
.rl-bartop{top:0;border-bottom:1px solid rgba(201,166,107,0.14)}
.rl-barbottom{bottom:0;justify-content:center;border-top:1px solid rgba(201,166,107,0.14)}
.rl-bar a{display:inline-flex;align-items:center;min-height:44px;color:#e8b872;text-decoration:none}
.rl-hud{display:flex;gap:8px}
.rl-hud button{min-height:44px;padding:0 16px!important;font:inherit;text-transform:uppercase;color:#a89e90;background:none;border:0;border-bottom:2px solid transparent;cursor:pointer}
.rl-hud button[aria-current=true]{color:#f3eadc;border-color:#ff7a3d}
.rl-progress{position:absolute;left:0;right:0;top:0;height:2px;background:#ff7a3d;transform-origin:left}
.rl-stack{max-width:860px;margin:0 auto!important;padding:80px 16px!important;display:flex;flex-direction:column;gap:32px}
.rl-stack .rl-heading{margin-bottom:24px!important}.rl-stack>a{align-self:center}
.rl a:focus-visible,.rl button:focus-visible{outline:2px solid #ff8a4c;outline-offset:3px}
`;
