"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { PreviewFollower } from "@/components/work/PreviewFollower";
import type { ProjectCategory, ProjectMeta } from "@/lib/content";
import { useAppReducedMotion } from "@/lib/reduced-motion";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Full-Stack & Backend",
  "Frontend",
  "Android",
];

export function WorkList({ projects }: { projects: ProjectMeta[] }) {
  const reducedMotion = useAppReducedMotion();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const rawCategory = searchParams.get("category") ?? "All";
  const activeCategory: "All" | ProjectCategory = CATEGORIES.includes(
    rawCategory as "All" | ProjectCategory
  )
    ? (rawCategory as "All" | ProjectCategory)
    : "All";

  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const hoveredProject =
    filtered.find((p) => p.slug === hoveredSlug) ?? null;

  const setCategory = (cat: "All" | ProjectCategory) => {
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "All") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  return (
    <>
      <CustomCursor active={hoveredProject !== null} label="VIEW" />
      <PreviewFollower project={hoveredProject} />

      {/* Category filter bar */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="mt-10 flex flex-wrap gap-3 border-b border-[#8A8174]/25 pb-6"
      >
        {CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setCategory(cat)}
              className={`font-mono text-xs tracking-[0.16em] uppercase px-3 py-1.5 transition-colors ${
                isSelected
                  ? "bg-[#ff7a3d] text-[#0B0A09] font-medium"
                  : "text-[#8A8174] hover:text-[#f3eadc]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Hairline-separated rows */}
      <div className="divide-y divide-[#8A8174]/20 border-b border-[#8A8174]/20">
        {filtered.map((project, idx) => {
          const isDimmed = hoveredSlug !== null && hoveredSlug !== project.slug;
          const isHovered = hoveredSlug === project.slug;

          return (
            <motion.article
              key={project.slug}
              onMouseEnter={() => setHoveredSlug(project.slug)}
              onMouseLeave={() => setHoveredSlug(null)}
              animate={
                reducedMotion
                  ? undefined
                  : { opacity: isDimmed ? 0.3 : 1 }
              }
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <Link
                href={`/work/${project.slug}`}
                className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-baseline"
              >
                <div className="flex items-baseline gap-4 md:col-span-5">
                  <span className="font-mono text-xs text-[#ff7a3d]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <motion.h2
                    layoutId={
                      reducedMotion ? undefined : `project-title-${project.slug}`
                    }
                    animate={
                      reducedMotion
                        ? undefined
                        : { x: isHovered ? 12 : 0 }
                    }
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display text-3xl md:text-4xl tracking-tight text-[#f3eadc] will-change-transform"
                  >
                    {project.shortTitle}
                  </motion.h2>
                  {project.lead && (
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#e8b872] uppercase">
                      LEAD
                    </span>
                  )}
                </div>

                <div className="md:col-span-5">
                  <p className="text-sm text-[#8A8174]">{project.outcome}</p>
                  <p className="mt-2 font-mono text-[11px] tracking-[0.12em] text-[#e8b872] uppercase">
                    {project.stack.join(" · ")}
                  </p>
                </div>

                <div className="flex items-center justify-between md:col-span-2 md:justify-end gap-4 font-mono text-xs text-[#8A8174]">
                  <span>{project.year}</span>
                  <span className="text-[#f3eadc] group-hover:text-[#ff7a3d]">
                    →
                  </span>
                </div>
              </Link>
            </motion.article>
          );
        })}
      </div>
    </>
  );
}
