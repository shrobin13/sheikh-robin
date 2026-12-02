"use client";

import { m } from "framer-motion";
import type { Category, Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
  index?: number;
  isAdmin?: boolean;
  onPreviewScreenshot?: (url: string, title: string) => void;
  onEdit?: (project: Project) => void;
  onDelete?: (id: string) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const DISPATCH_BAND_STYLES: Record<
  Exclude<Category, "All">,
  { band: string; diamond: string; label: string }
> = {
  "Full-Stack & Backend": {
    band: "bg-[#EFE3C8]/70 bg-desert-grain",
    diamond: "bg-[#B84A32]",
    label: "text-[#9A3B26]",
  },
  Frontend: {
    band: "bg-[#B84A32]/[0.07] bg-desert-grain",
    diamond: "bg-[#B84A32]",
    label: "text-[#9A3B26]",
  },
  Android: {
    band: "bg-[#3F624D]/[0.09] bg-desert-grain",
    diamond: "bg-[#3F624D]",
    label: "text-[#3F624D]",
  },
};

export function ProjectCard({
  project,
  index = 0,
  isAdmin = false,
  onPreviewScreenshot,
  onEdit,
  onDelete,
}: ProjectCardProps) {
  const indexStamp = `NO. ${String(index + 1).padStart(2, "0")}`;
  const bandStyle = DISPATCH_BAND_STYLES[project.category];

  return (
    <m.article
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.38,
        delay: Math.min(index * 0.06, 0.24),
        ease: EASE,
      }}
      className="flex flex-col justify-between overflow-hidden rounded-xl border-2 border-[#4A2C1A] bg-[#FAF2E1] shadow-[4px_4px_0px_#4A2C1A] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#4A2C1A]"
    >
      <div>
        {project.screenshotUrl ? (
          /* Mode A: Framed 16:9 Screenshot Banner */
          <div className="relative border-b-2 border-[#4A2C1A] bg-[#24364D]">
            <button
              type="button"
              onClick={() =>
                onPreviewScreenshot?.(project.screenshotUrl!, project.title)
              }
              className="group relative block aspect-video w-full cursor-zoom-in overflow-hidden"
              aria-label={`Preview ${project.title} screenshot`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.screenshotUrl}
                alt={`${project.title} preview`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover sepia-[0.12] contrast-[1.03] transition duration-300 group-hover:scale-[1.03] group-hover:sepia-0 group-hover:contrast-100"
              />
              <span className="pointer-events-none absolute bottom-2.5 right-2.5 rounded border border-[#4A2C1A] bg-[#FAF2E1]/95 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#2F1B10] opacity-0 transition group-hover:opacity-100">
                Inspect
              </span>
            </button>

            <span className="pointer-events-none absolute right-2.5 top-2.5 rounded border border-[#4A2C1A] bg-[#FAF2E1]/95 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#4A2C1A] shadow-[2px_2px_0px_#4A2C1A]">
              {project.period}
            </span>
          </div>
        ) : (
          /* Mode B: Compact Southwestern Dispatch Header Band */
          <div
            className={`flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[#4A2C1A]/25 px-6 py-4 ${bandStyle.band}`}
          >
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`h-2 w-2 shrink-0 rotate-45 ${bandStyle.diamond}`}
              />
              <span
                className={`font-mono text-[11px] font-bold uppercase tracking-wider ${bandStyle.label}`}
              >
                {indexStamp} {"//"} {project.category}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {(project.liveUrl || project.githubUrl) && (
                <a
                  href={project.liveUrl ?? project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  title={project.liveUrl ? "Live Demo" : "GitHub Repo"}
                  className="rounded border border-[#4A2C1A]/30 bg-[#FAF2E1] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#24364D] transition hover:border-[#B84A32] hover:text-[#B84A32]"
                >
                  {project.liveUrl ? "Live ↗" : "Repo ↗"}
                </a>
              )}
              <span className="rounded border border-[#4A2C1A]/40 bg-[#FAF2E1] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#4A2C1A]">
                {project.period}
              </span>
            </div>
          </div>
        )}

        {/* Card Body */}
        <div className="space-y-4 p-6 pb-0">
          <div>
            {project.screenshotUrl && (
              <span className="font-western-serif text-[11px] font-bold uppercase tracking-widest text-[#9A3B26]">
                {project.category}
              </span>
            )}
            <h3 className="font-western-serif mt-0.5 text-lg font-bold text-[#2F1B10]">
              {project.title}
            </h3>
          </div>

          <p className="text-sm font-medium text-[#5C3A21]">
            {project.tagline}
          </p>

          <ul className="space-y-2 text-sm text-[#4A2C1A]/90">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-[#B84A32]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Card Footer */}
      <div className="mt-6 space-y-4 border-t-2 border-dashed border-[#4A2C1A]/20 p-6 pt-4">
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-[#3F624D]/40 bg-[#3F624D]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#2E4A39]"
            >
              {tech}
            </span>
          ))}
        </div>

        {(project.githubUrl || project.liveUrl || isAdmin) && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {(project.githubUrl || project.liveUrl) && (
              <div className="font-western-serif flex items-center gap-5 text-xs font-bold uppercase tracking-wider">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#24364D] underline decoration-[#24364D]/50 underline-offset-4 transition hover:text-[#B84A32]"
                  >
                    GitHub Repo &rarr;
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#B84A32] underline decoration-[#B84A32]/50 underline-offset-4 transition hover:text-[#7E2D1C]"
                  >
                    Live Demo &rarr;
                  </a>
                )}
              </div>
            )}

            {isAdmin && (
              <div className="ml-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onEdit?.(project)}
                  className="cursor-pointer rounded border border-[#4A2C1A] bg-[#EFE3C8] px-2.5 py-1 font-mono text-[11px] font-bold text-[#2F1B10] shadow-[2px_2px_0px_#4A2C1A] hover:bg-[#E4D2AF] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
                >
                  {project.screenshotUrl ? "Edit" : "Add Screenshot"}
                </button>
                <button
                  type="button"
                  onClick={() => onDelete?.(project.id)}
                  className="cursor-pointer rounded border border-[#7E2D1C] bg-[#B84A32] px-2.5 py-1 font-mono text-[11px] font-bold text-[#FAF2E1] shadow-[2px_2px_0px_#4A2C1A] hover:bg-[#9E3C27] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </m.article>
  );
}
