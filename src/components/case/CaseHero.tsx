"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { ProjectMeta } from "@/lib/content";
import { useAppReducedMotion } from "@/lib/reduced-motion";

export function CaseHero({ project }: { project: ProjectMeta }) {
  const reducedMotion = useAppReducedMotion();

  return (
    <header className="border-b border-[#8A8174]/25 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/work"
          className="font-mono text-xs tracking-[0.18em] text-[#8A8174] uppercase transition-colors hover:text-[#ff7a3d]"
        >
          ← Back to Work
        </Link>
        <span className="font-mono text-xs tracking-[0.2em] text-[#e8b872] uppercase">
          SCENE 02 — CASE STUDY · {project.year}
        </span>
      </div>

      <motion.h1
        layoutId={reducedMotion ? undefined : `project-title-${project.slug}`}
        className="mt-8 font-display text-5xl sm:text-6xl md:text-7xl tracking-tight text-[#f3eadc]"
      >
        {project.title}
      </motion.h1>

      <p className="mt-5 max-w-3xl text-lg md:text-xl leading-relaxed text-[#f3eadc]/85">
        {project.outcome}
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#8A8174]/20 pt-6 sm:grid-cols-3">
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#8A8174] uppercase">
            Role
          </p>
          <p className="mt-1.5 text-sm text-[#f3eadc]">{project.role}</p>
        </div>

        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#8A8174] uppercase">
            Discipline
          </p>
          <p className="mt-1.5 text-sm text-[#f3eadc]">{project.category}</p>
        </div>

        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#8A8174] uppercase">
            Stack
          </p>
          <p className="mt-1.5 font-mono text-xs text-[#e8b872]">
            {project.stack.join(" · ")}
          </p>
        </div>
      </div>
    </header>
  );
}
