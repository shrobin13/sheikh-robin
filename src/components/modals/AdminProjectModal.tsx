"use client";

import { AnimatePresence, m } from "framer-motion";
import { useRef, useState } from "react";
import type { Category, Project } from "@/types/portfolio";

interface AdminProjectModalProps {
  isOpen: boolean;
  initialProject: Project | null;
  onClose: () => void;
  onSaved: (project: Project, mode: "create" | "edit") => void;
}

const CATEGORIES: Exclude<Category, "All">[] = [
  "Full-Stack & Backend",
  "Frontend",
  "Android",
];

const EASE = [0.22, 1, 0.36, 1] as const;

interface AdminProjectFormProps {
  initialProject: Project | null;
  onClose: () => void;
  onSaved: (project: Project, mode: "create" | "edit") => void;
}

function AdminProjectForm({
  initialProject,
  onClose,
  onSaved,
}: AdminProjectFormProps) {
  const [title, setTitle] = useState(initialProject?.title ?? "");
  const [period, setPeriod] = useState(initialProject?.period ?? "2026");
  const [category, setCategory] = useState<Exclude<Category, "All">>(
    initialProject?.category ?? "Full-Stack & Backend",
  );
  const [tagline, setTagline] = useState(initialProject?.tagline ?? "");
  const [highlightsText, setHighlightsText] = useState(
    initialProject?.highlights.join("\n") ?? "",
  );
  const [stackText, setStackText] = useState(
    initialProject?.stack.join(", ") ?? "",
  );
  const [githubUrl, setGithubUrl] = useState(initialProject?.githubUrl ?? "");
  const [liveUrl, setLiveUrl] = useState(initialProject?.liveUrl ?? "");
  const [screenshotUrl, setScreenshotUrl] = useState(
    initialProject?.screenshotUrl ?? "",
  );
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileUpload = async (file: File) => {
    setError(null);
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !data.url) {
        setError(data.error || "Screenshot upload failed.");
        return;
      }

      setScreenshotUrl(data.url);
    } catch {
      setError("Network error while uploading screenshot.");
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    setDragOver(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      void handleFileUpload(file);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setSaving(true);

    const payload = {
      title: title.trim(),
      period: period.trim(),
      category,
      tagline: tagline.trim(),
      highlights: highlightsText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      stack: stackText
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      githubUrl: githubUrl.trim() || undefined,
      liveUrl: liveUrl.trim() || undefined,
      screenshotUrl: screenshotUrl.trim() || undefined,
    };

    try {
      const isEdit = Boolean(initialProject);
      const endpoint = isEdit
        ? `/api/projects/${initialProject!.id}`
        : "/api/projects";
      const response = await fetch(endpoint, {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as {
        project?: Project;
        error?: string;
      };

      if (!response.ok || !data.project) {
        setError(data.error || "Failed to save project.");
        return;
      }

      onSaved(data.project, isEdit ? "edit" : "create");
      onClose();
    } catch {
      setError("Network error while saving project.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label className="font-western-serif mb-1 block text-xs font-bold uppercase tracking-wider text-[#5C3A21]">
            Project Title *
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. NoteKoi: Academic Platform"
            className="w-full rounded border-2 border-[#4A2C1A] bg-[#FDF7EB] px-3 py-2 text-sm text-[#2F1B10] outline-none focus:border-[#B84A32]"
          />
        </div>
        <div>
          <label className="font-western-serif mb-1 block text-xs font-bold uppercase tracking-wider text-[#5C3A21]">
            Period *
          </label>
          <input
            type="text"
            required
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
            placeholder="2026"
            className="w-full rounded border-2 border-[#4A2C1A] bg-[#FDF7EB] px-3 py-2 font-mono text-sm text-[#2F1B10] outline-none focus:border-[#B84A32]"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="font-western-serif mb-1 block text-xs font-bold uppercase tracking-wider text-[#5C3A21]">
            Category *
          </label>
          <select
            value={category}
            onChange={(event) =>
              setCategory(event.target.value as Exclude<Category, "All">)
            }
            className="w-full rounded border-2 border-[#4A2C1A] bg-[#FDF7EB] px-3 py-2 text-sm text-[#2F1B10] outline-none focus:border-[#B84A32]"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="font-western-serif mb-1 block text-xs font-bold uppercase tracking-wider text-[#5C3A21]">
            Tech Stack (comma-separated)
          </label>
          <input
            type="text"
            value={stackText}
            onChange={(event) => setStackText(event.target.value)}
            placeholder="Next.js, TypeScript, PostgreSQL"
            className="w-full rounded border-2 border-[#4A2C1A] bg-[#FDF7EB] px-3 py-2 font-mono text-xs text-[#2F1B10] outline-none focus:border-[#B84A32]"
          />
        </div>
      </div>

      <div>
        <label className="font-western-serif mb-1 block text-xs font-bold uppercase tracking-wider text-[#5C3A21]">
          Tagline *
        </label>
        <input
          type="text"
          required
          value={tagline}
          onChange={(event) => setTagline(event.target.value)}
          placeholder="Concise one-line summary..."
          className="w-full rounded border-2 border-[#4A2C1A] bg-[#FDF7EB] px-3 py-2 text-sm text-[#2F1B10] outline-none focus:border-[#B84A32]"
        />
      </div>

      <div>
        <label className="font-western-serif mb-1 block text-xs font-bold uppercase tracking-wider text-[#5C3A21]">
          Highlights (one per line)
        </label>
        <textarea
          rows={3}
          value={highlightsText}
          onChange={(event) => setHighlightsText(event.target.value)}
          placeholder="Built a REST API with RBAC...&#10;Integrated TanStack Query..."
          className="w-full rounded border-2 border-[#4A2C1A] bg-[#FDF7EB] px-3 py-2 text-sm text-[#2F1B10] outline-none focus:border-[#B84A32]"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="font-western-serif mb-1 block text-xs font-bold uppercase tracking-wider text-[#5C3A21]">
            GitHub URL
          </label>
          <input
            type="url"
            value={githubUrl}
            onChange={(event) => setGithubUrl(event.target.value)}
            placeholder="https://github.com/..."
            className="w-full rounded border-2 border-[#4A2C1A] bg-[#FDF7EB] px-3 py-2 font-mono text-xs text-[#2F1B10] outline-none focus:border-[#B84A32]"
          />
        </div>
        <div>
          <label className="font-western-serif mb-1 block text-xs font-bold uppercase tracking-wider text-[#5C3A21]">
            Live Demo URL
          </label>
          <input
            type="url"
            value={liveUrl}
            onChange={(event) => setLiveUrl(event.target.value)}
            placeholder="https://..."
            className="w-full rounded border-2 border-[#4A2C1A] bg-[#FDF7EB] px-3 py-2 font-mono text-xs text-[#2F1B10] outline-none focus:border-[#B84A32]"
          />
        </div>
      </div>

      {/* Screenshot Uploader */}
      <div>
        <label className="font-western-serif mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#5C3A21]">
          Project Screenshot (16:9)
        </label>

        <div
          onDragOver={(event) => {
            event.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={`rounded-lg border-2 border-dashed p-4 transition ${
            dragOver
              ? "border-[#B84A32] bg-[#B84A32]/10"
              : "border-[#4A2C1A]/45 bg-[#EFE3C8]/60"
          }`}
        >
          {screenshotUrl ? (
            <div className="space-y-3">
              <div className="relative aspect-video w-full overflow-hidden rounded border border-[#4A2C1A] bg-[#24364D]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={screenshotUrl}
                  alt="Screenshot preview"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="truncate font-mono text-[11px] text-[#5C3A21]">
                  {screenshotUrl}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="cursor-pointer rounded border border-[#4A2C1A] bg-[#FAF2E1] px-2.5 py-1 font-mono text-[11px] font-bold text-[#2F1B10] hover:bg-[#E4D2AF]"
                  >
                    Replace
                  </button>
                  <button
                    type="button"
                    onClick={() => setScreenshotUrl("")}
                    className="cursor-pointer rounded border border-[#B84A32] bg-[#B84A32]/10 px-2.5 py-1 font-mono text-[11px] font-bold text-[#9A3B26] hover:bg-[#B84A32]/20"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 py-3 text-center">
              <p className="font-western-serif text-xs text-[#5C3A21]">
                {uploading
                  ? "Uploading screenshot..."
                  : "Drag & drop PNG/JPEG/WebP here, or click to browse"}
              </p>
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="cursor-pointer rounded border-2 border-[#4A2C1A] bg-[#FAF2E1] px-3 py-1 font-mono text-xs font-bold text-[#2F1B10] shadow-[2px_2px_0px_#4A2C1A] hover:bg-[#E4D2AF] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              >
                Choose Image
              </button>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void handleFileUpload(file);
            }}
          />
        </div>
      </div>

      {error && (
        <p className="rounded border border-[#B84A32] bg-[#B84A32]/10 px-3 py-2 font-mono text-xs font-semibold text-[#9A3B26]">
          {error}
        </p>
      )}

      <div className="flex items-center justify-end gap-3 border-t-2 border-dashed border-[#4A2C1A]/20 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="font-western-serif cursor-pointer rounded border-2 border-[#4A2C1A]/40 bg-[#EFE3C8] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#4A2C1A] hover:bg-[#E4D2AF]"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving || uploading}
          className="font-western-serif cursor-pointer rounded border-2 border-[#4A2C1A] bg-[#B84A32] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#FAF2E1] shadow-[3px_3px_0px_#4A2C1A] transition hover:bg-[#9E3C27] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-60"
        >
          {saving
            ? "Saving..."
            : initialProject
              ? "Save Changes"
              : "Create Project"}
        </button>
      </div>
    </form>
  );
}

export function AdminProjectModal({
  isOpen,
  initialProject,
  onClose,
  onSaved,
}: AdminProjectModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#1B120C]/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={initialProject ? "Edit Project" : "Add Project"}
        >
          <m.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22, ease: EASE }}
            onClick={(event) => event.stopPropagation()}
            className="my-8 w-full max-w-2xl rounded-xl border-2 border-[#4A2C1A] bg-[#FAF2E1] p-6 shadow-[8px_8px_0px_#4A2C1A]"
          >
            <div className="mb-5 flex items-center justify-between border-b-2 border-dashed border-[#4A2C1A]/25 pb-3">
              <h2 className="font-western-display text-xl text-[#2F1B10]">
                {initialProject ? "Edit Trail Entry" : "New Trail Entry"}
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded border border-[#4A2C1A]/40 bg-[#EFE3C8] px-2.5 py-0.5 font-mono text-xs font-bold text-[#4A2C1A] hover:bg-[#E4D2AF]"
              >
                Close
              </button>
            </div>

            <AdminProjectForm
              key={initialProject?.id ?? "new"}
              initialProject={initialProject}
              onClose={onClose}
              onSaved={onSaved}
            />
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
