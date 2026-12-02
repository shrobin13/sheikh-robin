import type { Category, Project } from "@/types/portfolio";

const VALID_CATEGORIES: ReadonlySet<Exclude<Category, "All">> = new Set([
  "Full-Stack & Backend",
  "Frontend",
  "Android",
]);

function isSafeHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function parseProjectPayload(
  body: unknown,
): { data: Omit<Project, "id"> } | { error: string } {
  if (!body || typeof body !== "object") {
    return { error: "Invalid request payload." };
  }

  const raw = body as Record<string, unknown>;
  const title = typeof raw.title === "string" ? raw.title.trim() : "";
  const period = typeof raw.period === "string" ? raw.period.trim() : "";
  const tagline = typeof raw.tagline === "string" ? raw.tagline.trim() : "";
  const category = raw.category as Exclude<Category, "All">;

  if (!title || !period || !tagline) {
    return { error: "Title, period, and tagline are required." };
  }

  if (title.length > 200) {
    return { error: "Title must be 200 characters or fewer." };
  }
  if (period.length > 200) {
    return { error: "Period must be 200 characters or fewer." };
  }
  if (tagline.length > 200) {
    return { error: "Tagline must be 200 characters or fewer." };
  }

  if (!VALID_CATEGORIES.has(category)) {
    return { error: "Invalid project category." };
  }

  const stack = Array.isArray(raw.stack)
    ? raw.stack
        .filter((s): s is string => typeof s === "string")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  if (stack.length > 20) {
    return { error: "Stack may contain at most 20 items." };
  }
  if (stack.some((item) => item.length > 40)) {
    return { error: "Each stack item must be 40 characters or fewer." };
  }

  const highlights = Array.isArray(raw.highlights)
    ? raw.highlights
        .filter((h): h is string => typeof h === "string")
        .map((h) => h.trim())
        .filter(Boolean)
    : [];

  if (highlights.length > 20) {
    return { error: "Highlights may contain at most 20 items." };
  }
  if (highlights.some((item) => item.length > 300)) {
    return { error: "Each highlight must be 300 characters or fewer." };
  }

  const githubUrl =
    typeof raw.githubUrl === "string" && raw.githubUrl.trim()
      ? raw.githubUrl.trim()
      : undefined;

  if (githubUrl && !isSafeHttpUrl(githubUrl)) {
    return { error: "GitHub URL must start with https:// or http://." };
  }

  const liveUrl =
    typeof raw.liveUrl === "string" && raw.liveUrl.trim()
      ? raw.liveUrl.trim()
      : undefined;

  if (liveUrl && !isSafeHttpUrl(liveUrl)) {
    return { error: "Live demo URL must start with https:// or http://." };
  }

  const screenshotUrl =
    typeof raw.screenshotUrl === "string" && raw.screenshotUrl.trim()
      ? raw.screenshotUrl.trim()
      : undefined;

  if (
    screenshotUrl &&
    !screenshotUrl.startsWith("/uploads/") &&
    !isSafeHttpUrl(screenshotUrl)
  ) {
    return {
      error:
        "Screenshot URL must start with https://, http://, or /uploads/.",
    };
  }

  return {
    data: {
      title,
      period,
      tagline,
      category,
      stack,
      highlights,
      githubUrl,
      liveUrl,
      screenshotUrl,
    },
  };
}
