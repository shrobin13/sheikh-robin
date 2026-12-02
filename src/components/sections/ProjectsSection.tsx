"use client";

import { AnimatePresence, m } from "framer-motion";
import dynamic from "next/dynamic";
import { useState } from "react";
import { useAdmin } from "@/components/providers/AdminProvider";
import { PROJECT_CATEGORIES } from "@/data/portfolio";
import type { Category, Project } from "@/types/portfolio";
import { ProjectCard } from "./ProjectCard";

const AdminProjectModal = dynamic(
  () =>
    import("@/components/modals/AdminProjectModal").then(
      (mod) => mod.AdminProjectModal,
    ),
  { ssr: false },
);

const ScreenshotLightbox = dynamic(
  () =>
    import("@/components/modals/ScreenshotLightbox").then(
      (mod) => mod.ScreenshotLightbox,
    ),
  { ssr: false },
);

interface ProjectsSectionProps {
  initialProjects: Project[];
}

export function ProjectsSection({ initialProjects }: ProjectsSectionProps) {
  const { isAdmin } = useAdmin();
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [lightbox, setLightbox] = useState<{
    url: string;
    title: string;
  } | null>(null);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const handleSaved = (saved: Project, mode: "create" | "edit") => {
    setProjects((prev) =>
      mode === "create"
        ? [saved, ...prev]
        : prev.map((item) => (item.id === saved.id ? saved : item)),
    );
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Remove this project from the trail log?")) return;
    setDeleteError(null);
    try {
      const response = await fetch(`/api/projects/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as {
          error?: string;
        };
        setDeleteError(data.error || "Failed to delete project.");
        return;
      }
      setProjects((prev) => prev.filter((item) => item.id !== id));
    } catch {
      setDeleteError("Network error while deleting project.");
    }
  };

  return (
    <section id="projects" className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-western-serif text-xs font-bold uppercase tracking-[0.2em] text-[#3F624D]">
            Field-Tested Work
          </span>
          <h2 className="font-western-display mt-1 text-2xl text-[#2F1B10] sm:text-3xl">
            Selected Projects
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`font-western-serif cursor-pointer rounded border-2 px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
                activeCategory === category
                  ? "border-[#4A2C1A] bg-[#24364D] text-[#F4EAD5] shadow-[2px_2px_0px_#B84A32]"
                  : "border-[#4A2C1A]/30 bg-[#FAF2E1] text-[#5C3A21] hover:border-[#B84A32]"
              }`}
            >
              {category}
            </button>
          ))}

          {isAdmin && (
            <button
              type="button"
              onClick={() => {
                setEditingProject(null);
                setIsProjectModalOpen(true);
              }}
              className="font-western-serif cursor-pointer rounded border-2 border-[#4A2C1A] bg-[#B84A32] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FAF2E1] shadow-[2px_2px_0px_#4A2C1A] transition hover:bg-[#9E3C27] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              + Add Project
            </button>
          )}
        </div>
      </div>

      {deleteError && (
        <p className="rounded border border-[#B84A32] bg-[#B84A32]/10 px-3 py-2 font-mono text-xs font-semibold text-[#9A3B26]">
          {deleteError}
        </p>
      )}

      <m.div layout className="grid items-start gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isAdmin={isAdmin}
              onPreviewScreenshot={(url, title) => setLightbox({ url, title })}
              onEdit={(item) => {
                setEditingProject(item);
                setIsProjectModalOpen(true);
              }}
              onDelete={(id) => void handleDelete(id)}
            />
          ))}
        </AnimatePresence>
      </m.div>

      {lightbox && (
        <ScreenshotLightbox
          imageUrl={lightbox.url}
          title={lightbox.title}
          onClose={() => setLightbox(null)}
        />
      )}

      {isProjectModalOpen && (
        <AdminProjectModal
          isOpen={isProjectModalOpen}
          initialProject={editingProject}
          onClose={() => setIsProjectModalOpen(false)}
          onSaved={handleSaved}
        />
      )}
    </section>
  );
}
