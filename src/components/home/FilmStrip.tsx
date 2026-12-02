"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { Reveal } from "@/components/motion/Reveal";
import type { ProjectMeta } from "@/lib/content";
import { useAppReducedMotion } from "@/lib/reduced-motion";

function FrameArtwork({ slug }: { slug: string }) {
  if (slug === "notekoi") {
    return (
      <svg
        viewBox="0 0 360 110"
        className="h-24 w-full"
        aria-hidden="true"
      >
        {/* RBAC Matrix */}
        {[
          { x: 115, y: 8, label: "SUPER" },
          { x: 25, y: 44, label: "INSTITUTE" },
          { x: 115, y: 44, label: "MOD" },
          { x: 205, y: 44, label: "DEPT" },
          { x: 70, y: 80, label: "CR" },
          { x: 165, y: 80, label: "STUDENT" },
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
        <path
          d="M153 30 V37 M63 37 H243 M63 37 V44 M153 37 V44 M243 37 V44 M108 66 V80 M203 66 V80"
          stroke="#E2552D"
          strokeWidth="1.2"
          fill="none"
        />
      </svg>
    );
  }

  if (slug === "gearup") {
    return (
      <svg
        viewBox="0 0 360 110"
        className="h-24 w-full"
        aria-hidden="true"
      >
        {/* Route-guard tree */}
        <rect x="135" y="8" width="90" height="22" fill="#0B0A09" stroke="#C9A66B" strokeOpacity="0.55" />
        <text x="180" y="22" textAnchor="middle" fill="#C9A66B" fontSize="8.5" fontFamily="monospace">
          AUTH GUARD
        </text>
        {[
          { x: 20, label: "CUSTOMER" },
          { x: 135, label: "PROVIDER" },
          { x: 250, label: "ADMIN" },
        ].map((r) => (
          <g key={r.label}>
            <rect x={r.x} y="56" width="90" height="22" fill="#0B0A09" stroke="#8A8174" strokeOpacity="0.45" />
            <text x={r.x + 45} y="70" textAnchor="middle" fill="#F2E9DC" fontSize="8.5" fontFamily="monospace">
              {r.label}
            </text>
          </g>
        ))}
        <rect x="135" y="86" width="90" height="18" fill="#0B0A09" stroke="#E2552D" strokeOpacity="0.6" />
        <text x="180" y="98" textAnchor="middle" fill="#E2552D" fontSize="8" fontFamily="monospace">
          STRIPE CHECKOUT
        </text>
        <path
          d="M180 30 V43 M65 43 H295 M65 43 V56 M180 43 V56 M295 43 V56 M65 78 V95 H135"
          stroke="#C9A66B"
          strokeWidth="1.2"
          fill="none"
        />
      </svg>
    );
  }

  if (slug === "fecpc") {
    return (
      <svg
        viewBox="0 0 360 110"
        className="h-24 w-full"
        aria-hidden="true"
      >
        {/* Events timeline */}
        <line x1="28" y1="55" x2="332" y2="55" stroke="#E2552D" strokeWidth="1.3" />
        {[
          { x: 48, label: "EVENTS", y: 22 },
          { x: 134, label: "POLLS", y: 78 },
          { x: 220, label: "ALUMNI", y: 22 },
          { x: 306, label: "FINANCE", y: 78 },
        ].map((node) => (
          <g key={node.label}>
            <circle cx={node.x} cy="55" r="4" fill="#0B0A09" stroke="#C9A66B" strokeWidth="1.4" />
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

  // ledgerlens: receipt flow
  return (
    <svg
      viewBox="0 0 360 110"
      className="h-24 w-full"
      aria-hidden="true"
    >
      {[
        { x: 16, label: "RECEIPT" },
        { x: 135, label: "LEDGER" },
        { x: 254, label: "LOCAL DB" },
      ].map((step) => (
        <g key={step.label}>
          <rect x={step.x} y="38" width="88" height="32" fill="#0B0A09" stroke="#8A8174" strokeOpacity="0.45" />
          <text x={step.x + 44} y="57" textAnchor="middle" fill="#F2E9DC" fontSize="8.5" fontFamily="monospace">
            {step.label}
          </text>
        </g>
      ))}
      <path d="M104 54 H135 M223 54 H254" stroke="#C9A66B" strokeWidth="1.4" fill="none" />
      <text x="180" y="92" textAnchor="middle" fill="#8A8174" fontSize="8" fontFamily="monospace">
        OFFLINE-FIRST · ZERO NETWORK DEPENDENCY
      </text>
    </svg>
  );
}

const SPROCKET_STYLE = {
  backgroundImage:
    "repeating-linear-gradient(to bottom, transparent 0px, transparent 10px, rgba(138, 129, 116, 0.28) 10px, rgba(138, 129, 116, 0.28) 18px, transparent 18px, transparent 28px)",
};

function FilmFrame({
  project,
  index,
  total,
  progress,
  isPinned,
}: {
  project: ProjectMeta;
  index: number;
  total: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  isPinned: boolean;
}) {
  const center = total > 1 ? index / (total - 1) : 0;
  const span = 1 / Math.max(total - 1, 1);
  const s0 = Math.max(0, center - span);
  const s1 = Math.max(0, center - span * 0.22);
  const s2 = center;
  const s3 = Math.min(1, center + span * 0.22);
  const s4 = Math.min(1, center + span);

  // Scale 0.92 -> 1.0 entering center, slow push-in 1.0 -> 1.04 while centered
  const scale = useTransform(
    progress,
    [s0, s1, s2, s3, s4],
    [0.92, 1.0, 1.04, 1.0, 0.92]
  );
  const opacity = useTransform(
    progress,
    [s0, s1, s2, s3, s4],
    [0.48, 1, 1, 1, 0.48]
  );

  const frameNumber = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      style={isPinned ? { scale, opacity } : undefined}
      className={`relative shrink-0 border-t border-b border-[#8A8174]/25 bg-[#100E0C]/85 px-8 py-7 md:px-12 md:py-9 will-change-transform ${
        project.lead
          ? "w-full md:w-[56vw] lg:w-[48vw]"
          : "w-full md:w-[44vw] lg:w-[38vw]"
      }`}
    >
      {/* Decorative sprocket-hole strips */}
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
        <span className="font-mono text-3xl md:text-4xl font-light tracking-tight text-[#E2552D]">
          {frameNumber}
        </span>
        <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-[#8A8174] uppercase">
          {project.lead && <span className="text-[#C9A66B]">LEAD</span>}
          <span>{project.year}</span>
        </div>
      </div>

      {/* SVG artwork panel */}
      <div className="my-5 border-y border-[#8A8174]/15 bg-[#0B0A09]/70 px-3 py-3">
        <FrameArtwork slug={project.slug} />
      </div>

      <h3 className="font-display text-3xl md:text-4xl tracking-tight text-[#F2E9DC]">
        <Link
          href={`/work/${project.slug}`}
          className="transition-colors hover:text-[#E2552D]"
        >
          {project.shortTitle}
        </Link>
      </h3>

      {/* Single outcome line */}
      <p className="mt-2 truncate text-sm text-[#8A8174]">{project.outcome}</p>

      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-[#8A8174]/15 pt-4 font-mono text-[11px] tracking-[0.12em] text-[#8A8174] uppercase">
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
        {project.githubUrl && project.githubUrl !== "TODO" ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs tracking-[0.14em] text-[#8A8174] uppercase hover:text-[#F2E9DC]"
          >
            GitHub ↗
          </a>
        ) : (
          <span className="font-mono text-xs text-[#8A8174]">GitHub: TODO</span>
        )}
      </div>
    </motion.article>
  );
}

export function FilmStrip({ projects }: { projects: ProjectMeta[] }) {
  const reducedMotion = useAppReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-64%"]);

  return (
    <section aria-labelledby="work-heading" className="relative">
      <div className="mx-auto max-w-6xl px-6 pt-6 pb-4 md:px-10">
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

      {/* Desktop pinned horizontal film strip (disabled under reducedMotion) */}
      {!reducedMotion && (
        <div ref={trackRef} className="hidden md:block relative h-[240vh]">
          <div className="sticky top-16 flex h-[calc(100vh-4rem)] items-center overflow-hidden px-10">
            <motion.div
              style={{ x }}
              className="flex items-stretch gap-8 will-change-transform"
            >
              {projects.map((project, idx) => (
                <FilmFrame
                  key={project.slug}
                  project={project}
                  index={idx}
                  total={projects.length}
                  progress={scrollYProgress}
                  isPinned={true}
                />
              ))}
            </motion.div>
          </div>
        </div>
      )}

      {/* Mobile vertical stack + reduced-motion fallback */}
      <div
        className={`mx-auto max-w-6xl px-6 pb-16 space-y-6 ${
          reducedMotion ? "block" : "md:hidden"
        }`}
      >
        {projects.map((project, idx) => (
          <Reveal key={project.slug} delay={idx * 0.05}>
            <FilmFrame
              project={project}
              index={idx}
              total={projects.length}
              progress={scrollYProgress}
              isPinned={false}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
