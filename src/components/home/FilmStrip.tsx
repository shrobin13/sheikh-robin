"use client";

import {
  motion,
  type MotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import type { ProjectMeta } from "@/lib/content";
import { inView, reveal } from "@/lib/motion";
import { useAppReducedMotion } from "@/lib/reduced-motion";

function FrameArtwork({
  slug,
  draw,
}: {
  slug: string;
  draw?: MotionValue<number>;
}) {
  const pathStyle = draw ? { pathLength: draw } : undefined;

  if (slug === "notekoi") {
    return (
      <svg viewBox="0 0 360 110" className="h-24 w-full" aria-hidden="true">
        {[
          { x: 115, y: 8, label: "PLATFORM" },
          { x: 25, y: 44, label: "SUB ADMIN" },
          { x: 115, y: 44, label: "TEACHER" },
          { x: 205, y: 44, label: "CR / CO-CR" },
          { x: 70, y: 80, label: "STUDENT" },
          { x: 165, y: 80, label: "GUEST" },
        ].map((n) => (
          <g key={n.label}>
            <rect
              x={n.x}
              y={n.y}
              width="76"
              height="22"
              fill="#0B0A09"
              stroke="#8A8174"
              strokeOpacity="0.45"
            />
            <text
              x={n.x + 38}
              y={n.y + 14}
              textAnchor="middle"
              fill="#F2E9DC"
              fontSize="8.5"
              fontFamily="monospace"
            >
              {n.label}
            </text>
          </g>
        ))}
        <motion.path
          d="M153 30 V37 M63 37 H243 M63 37 V44 M153 37 V44 M243 37 V44 M108 66 V80 M203 66 V80"
          stroke="#E2552D"
          strokeWidth="1.4"
          fill="none"
          style={pathStyle}
        />
      </svg>
    );
  }

  if (slug === "gearup") {
    return (
      <svg viewBox="0 0 360 110" className="h-24 w-full" aria-hidden="true">
        <rect
          x="135"
          y="8"
          width="90"
          height="22"
          fill="#0B0A09"
          stroke="#C9A66B"
          strokeOpacity="0.55"
        />
        <text
          x="180"
          y="22"
          textAnchor="middle"
          fill="#C9A66B"
          fontSize="8.5"
          fontFamily="monospace"
        >
          AUTH GUARD
        </text>
        {[
          { x: 20, label: "CUSTOMER" },
          { x: 135, label: "PROVIDER" },
          { x: 250, label: "ADMIN" },
        ].map((r) => (
          <g key={r.label}>
            <rect
              x={r.x}
              y="56"
              width="90"
              height="22"
              fill="#0B0A09"
              stroke="#8A8174"
              strokeOpacity="0.45"
            />
            <text
              x={r.x + 45}
              y="70"
              textAnchor="middle"
              fill="#F2E9DC"
              fontSize="8.5"
              fontFamily="monospace"
            >
              {r.label}
            </text>
          </g>
        ))}
        <rect
          x="135"
          y="86"
          width="90"
          height="18"
          fill="#0B0A09"
          stroke="#E2552D"
          strokeOpacity="0.6"
        />
        <text
          x="180"
          y="98"
          textAnchor="middle"
          fill="#E2552D"
          fontSize="8"
          fontFamily="monospace"
        >
          STRIPE CHECKOUT
        </text>
        <motion.path
          d="M180 30 V43 M65 43 H295 M65 43 V56 M180 43 V56 M295 43 V56 M65 78 V95 H135"
          stroke="#C9A66B"
          strokeWidth="1.4"
          fill="none"
          style={pathStyle}
        />
      </svg>
    );
  }

  if (slug === "fecpc") {
    return (
      <svg viewBox="0 0 360 110" className="h-24 w-full" aria-hidden="true">
        <motion.path
          d="M28 55 L332 55"
          stroke="#E2552D"
          strokeWidth="1.4"
          fill="none"
          style={pathStyle}
        />
        {[
          { x: 48, label: "EVENTS", y: 22 },
          { x: 134, label: "POLLS", y: 78 },
          { x: 220, label: "ALUMNI", y: 22 },
          { x: 306, label: "FINANCE", y: 78 },
        ].map((node) => (
          <g key={node.label}>
            <circle
              cx={node.x}
              cy="55"
              r="4"
              fill="#0B0A09"
              stroke="#C9A66B"
              strokeWidth="1.4"
            />
            <line
              x1={node.x}
              y1="55"
              x2={node.x}
              y2={node.y < 55 ? 36 : 72}
              stroke="#8A8174"
              strokeOpacity="0.5"
            />
            <text
              x={node.x}
              y={node.y}
              textAnchor="middle"
              fill="#F2E9DC"
              fontSize="8.5"
              fontFamily="monospace"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 110" className="h-24 w-full" aria-hidden="true">
      {[
        { x: 16, label: "RECEIPT" },
        { x: 135, label: "LEDGER" },
        { x: 254, label: "LOCAL DB" },
      ].map((step) => (
        <g key={step.label}>
          <rect
            x={step.x}
            y="38"
            width="88"
            height="32"
            fill="#0B0A09"
            stroke="#8A8174"
            strokeOpacity="0.45"
          />
          <text
            x={step.x + 44}
            y="57"
            textAnchor="middle"
            fill="#F2E9DC"
            fontSize="8.5"
            fontFamily="monospace"
          >
            {step.label}
          </text>
        </g>
      ))}
      <motion.path
        d="M104 54 H135 M223 54 H254"
        stroke="#C9A66B"
        strokeWidth="1.4"
        fill="none"
        style={pathStyle}
      />
      <text
        x="180"
        y="92"
        textAnchor="middle"
        fill="#8A8174"
        fontSize="8"
        fontFamily="monospace"
      >
        OFFLINE-FIRST · ZERO NETWORK DEPENDENCY
      </text>
    </svg>
  );
}

const SPROCKET_STYLE = {
  backgroundImage:
    "repeating-linear-gradient(to bottom, transparent 0px, transparent 10px, rgba(138, 129, 116, 0.28) 10px, rgba(138, 129, 116, 0.28) 18px, transparent 18px, transparent 28px)",
};

function PinnedFilmFrame({
  project,
  index,
  total,
  p,
}: {
  project: ProjectMeta;
  index: number;
  total: number;
  p: MotionValue<number>;
}) {
  const denom = Math.max(total - 1, 1);
  const d = useTransform(p, (v) => Math.abs(v - index / denom));
  const scale = useTransform(d, [0, 0.5], [1, 0.9]);
  const opacity = useTransform(d, [0, 0.4], [1, 0.35]);
  const draw = useTransform(d, [0.3, 0], [0, 1]);
  const push = useTransform(d, [0, 0.5], [1.06, 1]);

  const frameNumber = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      style={{ scale, opacity }}
      className={`relative flex-none border-y border-[#8A8174]/25 bg-[#100E0C]/85 px-10 py-7 md:px-12 md:py-9 will-change-transform ${
        project.lead ? "w-[min(72vw,880px)]" : "w-[min(56vw,640px)]"
      }`}
    >
      <div
        aria-hidden="true"
        style={SPROCKET_STYLE}
        className="pointer-events-none absolute top-3 bottom-3 left-2.5 w-1.5"
      />
      <div
        aria-hidden="true"
        style={SPROCKET_STYLE}
        className="pointer-events-none absolute top-3 bottom-3 right-2.5 w-1.5"
      />

      <div className="flex items-baseline justify-between gap-4">
        <span className="font-mono text-2xl font-light tracking-tight text-[#E2552D]">
          {frameNumber}
        </span>
        <span className="font-mono text-xs tracking-[0.18em] text-[#8A8174] uppercase">
          {project.lead ? "LEAD · " : ""}
          {project.year}
        </span>
      </div>

      {/* SVG artwork panel with push-in */}
      <div className="my-5 overflow-hidden border-y border-[#8A8174]/15 bg-[#0B0A09]/70 px-3 py-3">
        <motion.div style={{ scale: push }} className="will-change-transform">
          <FrameArtwork slug={project.slug} draw={draw} />
        </motion.div>
      </div>

      <h3 className="font-display text-[40px] lg:text-[56px] leading-[1.02] tracking-tight text-[#F2E9DC]">
        <Link
          href={`/work/${project.slug}`}
          className="transition-colors hover:text-[#E2552D]"
        >
          {project.shortTitle}
        </Link>
      </h3>

      <p className="mt-2.5 line-clamp-2 text-sm text-[#8A8174]">
        {project.outcome}
      </p>

      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-[#8A8174]/15 pt-4 font-mono text-xs tracking-[0.08em] text-[#8A8174] uppercase">
        {project.stack.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between">
        <Link
          href={`/work/${project.slug}`}
          className="font-mono text-xs tracking-[0.18em] text-[#F2E9DC] uppercase border-b border-[#E2552D] pb-1 transition-colors hover:text-[#E2552D]"
        >
          Case Study →
        </Link>
        {project.githubUrl && project.githubUrl !== "TODO" && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs tracking-[0.14em] text-[#8A8174] uppercase hover:text-[#F2E9DC]"
          >
            GitHub ↗
          </a>
        )}
      </div>
    </motion.article>
  );
}

function StaticFilmFrame({
  project,
  index,
}: {
  project: ProjectMeta;
  index: number;
}) {
  const frameNumber = String(index + 1).padStart(2, "0");

  return (
    <article className="relative border-y border-[#8A8174]/25 bg-[#100E0C]/85 px-7 py-6">
      <div
        aria-hidden="true"
        style={SPROCKET_STYLE}
        className="pointer-events-none absolute top-3 bottom-3 left-2 w-1.5"
      />
      <div
        aria-hidden="true"
        style={SPROCKET_STYLE}
        className="pointer-events-none absolute top-3 bottom-3 right-2 w-1.5"
      />
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-mono text-2xl font-light text-[#E2552D]">
          {frameNumber}
        </span>
        <span className="font-mono text-xs tracking-[0.18em] text-[#8A8174] uppercase">
          {project.year}
        </span>
      </div>
      <div className="my-4 border-y border-[#8A8174]/15 bg-[#0B0A09]/70 px-3 py-3">
        <FrameArtwork slug={project.slug} />
      </div>
      <h3 className="font-display text-4xl leading-[1.04] tracking-tight text-[#F2E9DC]">
        <Link href={`/work/${project.slug}`} className="hover:text-[#E2552D]">
          {project.shortTitle}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-2 text-sm text-[#8A8174]">
        {project.outcome}
      </p>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-[#8A8174]/15 pt-3 font-mono text-xs text-[#8A8174] uppercase">
        {project.stack.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
      <div className="mt-4">
        <Link
          href={`/work/${project.slug}`}
          className="font-mono text-xs tracking-[0.16em] text-[#F2E9DC] uppercase border-b border-[#E2552D] pb-1"
        >
          Case Study →
        </Link>
      </div>
    </article>
  );
}

export function FilmStrip({ projects }: { projects: ProjectMeta[] }) {
  const reducedMotion = useAppReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(1400);
  const [vh, setVh] = useState(900);
  const [activeFrame, setActiveFrame] = useState(1);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const x = useTransform(p, [0, 1], [0, -dist]);

  useLayoutEffect(() => {
    const measure = () => {
      if (trackRef.current) {
        setDist(Math.max(trackRef.current.scrollWidth - window.innerWidth, 0));
      }
      setVh(window.innerHeight);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [projects.length]);

  useMotionValueEvent(p, "change", (latest) => {
    const idx = Math.min(
      projects.length,
      Math.max(1, Math.round(latest * (projects.length - 1)) + 1)
    );
    setActiveFrame(idx);
  });

  return (
    <section aria-labelledby="work-heading" className="relative">
      <div className="mx-auto max-w-6xl px-6 pb-4 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[#8A8174]/25 pt-6">
          <h2
            id="work-heading"
            className="font-display text-3xl md:text-4xl tracking-tight text-[#F2E9DC]"
          >
            Selected Reels
          </h2>
          <Link
            href="/work"
            className="font-mono text-xs tracking-[0.18em] text-[#C9A66B] uppercase hover:text-[#E2552D]"
          >
            All Projects ({projects.length}) →
          </Link>
        </div>
      </div>

      {/* Desktop pinned horizontal strip */}
      {!reducedMotion && (
        <div
          ref={sectionRef}
          style={{ height: dist + vh }}
          className="hidden md:block relative"
        >
          <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex flex-nowrap items-center gap-8 pl-[max(5vw,calc((100vw-1120px)/2))] pr-[24vw] will-change-transform"
            >
              {projects.map((project, idx) => (
                <PinnedFilmFrame
                  key={project.slug}
                  project={project}
                  index={idx}
                  total={projects.length}
                  p={p}
                />
              ))}
            </motion.div>

            {/* 01 / 04 counter + progress bar */}
            <div className="mx-auto mt-8 flex w-full max-w-6xl items-center gap-4 px-10">
              <span className="font-mono text-xs tracking-[0.2em] text-[#C9A66B] tabular-nums">
                {String(activeFrame).padStart(2, "0")} /{" "}
                {String(projects.length).padStart(2, "0")}
              </span>
              <div className="h-px flex-1 bg-[#8A8174]/25">
                <motion.div
                  style={{ scaleX: p }}
                  className="h-full origin-left bg-[#E2552D] will-change-transform"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile vertical stack + reduced-motion fallback */}
      <div
        className={`mx-auto max-w-6xl space-y-6 px-6 pb-16 ${
          reducedMotion ? "block" : "md:hidden"
        }`}
      >
        {projects.map((project, idx) =>
          reducedMotion ? (
            <StaticFilmFrame key={project.slug} project={project} index={idx} />
          ) : (
            <motion.div
              key={project.slug}
              variants={reveal}
              custom={idx}
              initial="hidden"
              whileInView="show"
              viewport={inView}
            >
              <StaticFilmFrame project={project} index={idx} />
            </motion.div>
          )
        )}
      </div>
    </section>
  );
}
