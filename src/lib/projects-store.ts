import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { PROJECTS } from "../data/portfolio.ts";
import type { Project } from "@/types/portfolio";

const DEFAULT_PROJECTS_FILE = path.join(process.cwd(), "data", "projects.json");
const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

async function removeUploadedScreenshot(
  screenshotUrl: string | undefined,
): Promise<void> {
  if (!screenshotUrl || !screenshotUrl.startsWith("/uploads/")) return;
  const filename = path.basename(screenshotUrl);
  if (!filename || filename === "." || filename === "..") return;

  await rm(path.join(UPLOADS_DIR, filename), { force: true });
}

async function ensureStore(
  projectsFile: string = DEFAULT_PROJECTS_FILE,
): Promise<Project[]> {
  try {
    const raw = await readFile(projectsFile, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      throw new Error("Projects store must contain a JSON array.");
    }
    return parsed as Project[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return PROJECTS;
    }
    throw error;
  }
}

async function saveProjects(
  projects: Project[],
  projectsFile: string = DEFAULT_PROJECTS_FILE,
): Promise<void> {
  const dir = path.dirname(projectsFile);
  await mkdir(dir, { recursive: true });
  const tempFile = path.join(
    dir,
    `.${path.basename(projectsFile)}.${process.pid}.${Date.now()}.tmp`,
  );
  await writeFile(tempFile, JSON.stringify(projects, null, 2), "utf8");
  await rename(tempFile, projectsFile);
}

export async function getProjects(
  projectsFile: string = DEFAULT_PROJECTS_FILE,
): Promise<Project[]> {
  return ensureStore(projectsFile);
}

export async function createProject(
  input: Omit<Project, "id">,
  projectsFile: string = DEFAULT_PROJECTS_FILE,
): Promise<Project> {
  const projects = await ensureStore(projectsFile);
  const slug = input.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 32);
  const project: Project = {
    ...input,
    id: `${slug || "project"}-${Date.now().toString(36)}`,
  };
  const next = [project, ...projects];
  await saveProjects(next, projectsFile);
  return project;
}

export async function updateProject(
  id: string,
  input: Omit<Project, "id">,
  projectsFile: string = DEFAULT_PROJECTS_FILE,
): Promise<Project | null> {
  const projects = await ensureStore(projectsFile);
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const previous = projects[index];
  const updated: Project = { ...input, id };
  projects[index] = updated;
  await saveProjects(projects, projectsFile);

  if (previous.screenshotUrl !== updated.screenshotUrl) {
    await removeUploadedScreenshot(previous.screenshotUrl);
  }

  return updated;
}

export async function deleteProject(
  id: string,
  projectsFile: string = DEFAULT_PROJECTS_FILE,
): Promise<boolean> {
  const projects = await ensureStore(projectsFile);
  const target = projects.find((p) => p.id === id);
  if (!target) return false;

  const next = projects.filter((p) => p.id !== id);
  await saveProjects(next, projectsFile);
  await removeUploadedScreenshot(target.screenshotUrl);
  return true;
}
