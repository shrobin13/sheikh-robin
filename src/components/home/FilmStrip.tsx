"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { Reveal } from "@/components/motion/Reveal";
import type { ProjectMeta } from "@/lib/content";
import { useAppReducedMotion } from "@/lib/reduced-motion";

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
  const scale = useTransform(
    progress,
    [Math.max(0, center - span), center, Math.min(1, center + span)],
    [0.92, 1, 0.92]
  );
  const opacity = useTransform(
    progress,
    [Math.max(0, center - span), center, Math.min(1, center + span)],
    [0.52, 1, 0.52]
  );

  const frameNumber = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      style={isPinned ? { scale, opacity } : undefined}
      className={`shrink-0 border-t border-b border-[#8A8174]/25 bg-[#100E0C]/80 p-7 md:p-10 will-change-transform ${
        project.lead ? "w-full md:w-[56vw] lg:w-[48vw]" : "w-full md:w-[44vw] lg:w-[38vw]"
      }`}
    >
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-mono text-4xl md:text-5xl font-light tracking-tight text-[#E2552D]">
          {frameNumber}
        </span>
        <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-[#8A8174] uppercase">
          {project.lead && (
            <span className="text-[#C9A66B]">LEAD FRAME</span>
          )}
          <span>{project.year}</span>
        </div>
      </div>

      <h3 className="mt-6 font-display text-3xl md:text-4xl tracking-tight text-[#F2E9DC]">
        <Link
          href={`/work/${project.slug}`}
          className="transition-colors hover:text-[#E2552D]"
        >
          {project.shortTitle}
        </Link>
      </h3>

      <p className="mt-2 font-mono text-xs text-[#C9A66B] uppercase tracking-[0.12em]">
        {project.role}
      </p>

      <p className="mt-4 text-sm md:text-base leading-relaxed text-[#F2E9DC]/85">
        {project.outcome}
      </p>

      <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 border-t border-[#8A8174]/15 pt-4 font-mono text-[11px] tracking-[0.12em] text-[#8A8174] uppercase">
        {project.stack.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <Link
          href={`/work/${project.slug}`}
          className="font-mono text-xs tracking-[0.18em] text-[#F2E9DC] uppercase border-b border-[#E2552D] pb-1 transition-colors hover:text-[#E2552D]"
        >
          Open Case Study →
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
      <div className="mx-auto max-w-6xl px-6 pt-10 pb-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[#8A8174]/25 pt-8">
          <div>
            <p className="font-mono text-xs tracking-[0.24em] text-[#8A8174] uppercase">
              SCENE 02 — WORK
            </p>
            <h2
              id="work-heading"
              className="mt-2 font-display text-4xl md:text-5xl tracking-tight text-[#F2E9DC]"
            >
              Selected Reels
            </h2>
          </div>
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
        <div
          ref={trackRef}
          className="hidden md:block relative h-[240vh]"
        >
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
