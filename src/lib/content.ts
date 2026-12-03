import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "content");
const PROJECTS_DIR = path.join(CONTENT_DIR, "projects");
const POSTS_DIR = path.join(CONTENT_DIR, "posts");

export type ProjectCategory = "Full-Stack & Backend" | "Frontend" | "Android";

export interface ProjectMeta {
  slug: string;
  order: number;
  title: string;
  shortTitle: string;
  lead?: boolean;
  year: string;
  role: string;
  category: ProjectCategory;
  outcome: string;
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  docsUrl?: string;
  previewAccent: string;
}

export interface ProjectEntry {
  meta: ProjectMeta;
  content: string;
}

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  readingTime: string;
  draft?: boolean;
}

export interface PostEntry {
  meta: PostMeta;
  content: string;
}

function estimateReadingTime(text: string): string {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

export function getAllProjects(): ProjectMeta[] {
  if (!fs.existsSync(PROJECTS_DIR)) return [];
  const files = fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith(".mdx"));

  const projects = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), "utf-8");
    const { data } = matter(raw);
    return {
      slug,
      order: Number(data.order ?? 99),
      title: String(data.title ?? slug),
      shortTitle: String(data.shortTitle ?? data.title ?? slug),
      lead: Boolean(data.lead),
      year: String(data.year ?? "2026"),
      role: String(data.role ?? "Engineer"),
      category: (data.category as ProjectCategory) ?? "Full-Stack & Backend",
      outcome: String(data.outcome ?? ""),
      stack: Array.isArray(data.stack) ? data.stack.map(String) : [],
      githubUrl: data.githubUrl ? String(data.githubUrl) : undefined,
      liveUrl: data.liveUrl ? String(data.liveUrl) : undefined,
      docsUrl: data.docsUrl ? String(data.docsUrl) : undefined,
      previewAccent: String(data.previewAccent ?? "#ff7a3d"),
    } satisfies ProjectMeta;
  });

  return projects.sort((a, b) => a.order - b.order);
}

export function getProjectBySlug(slug: string): ProjectEntry | null {
  const filePath = path.join(PROJECTS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return {
    meta: {
      slug,
      order: Number(data.order ?? 99),
      title: String(data.title ?? slug),
      shortTitle: String(data.shortTitle ?? data.title ?? slug),
      lead: Boolean(data.lead),
      year: String(data.year ?? "2026"),
      role: String(data.role ?? "Engineer"),
      category: (data.category as ProjectCategory) ?? "Full-Stack & Backend",
      outcome: String(data.outcome ?? ""),
      stack: Array.isArray(data.stack) ? data.stack.map(String) : [],
      githubUrl: data.githubUrl ? String(data.githubUrl) : undefined,
      liveUrl: data.liveUrl ? String(data.liveUrl) : undefined,
      docsUrl: data.docsUrl ? String(data.docsUrl) : undefined,
      previewAccent: String(data.previewAccent ?? "#ff7a3d"),
    },
    content,
  };
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".mdx"));

  const posts = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf-8");
    const { data, content } = matter(raw);
    return {
      slug,
      title: String(data.title ?? slug),
      date: String(data.date ?? "2026-11-01"),
      summary: String(data.summary ?? ""),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      readingTime: String(data.readingTime ?? estimateReadingTime(content)),
      draft: Boolean(data.draft),
    } satisfies PostMeta;
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): PostEntry | null {
  const filePath = path.join(POSTS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return {
    meta: {
      slug,
      title: String(data.title ?? slug),
      date: String(data.date ?? "2026-11-01"),
      summary: String(data.summary ?? ""),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      readingTime: String(data.readingTime ?? estimateReadingTime(content)),
      draft: Boolean(data.draft),
    },
    content,
  };
}
