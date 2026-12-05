export const SITE = {
  brand: "SHEIKH ROBIN",
  name: "Sheikh Nashid Mahmud Robin",
  role: "Full-Stack & Backend Engineer",
  headline: "I build backends that hold up, and interfaces that feel effortless.",
  location: "Faridpur, Bangladesh (UTC+6)",
  education: "B.Sc. CSE, Faridpur Engineering College · 5th Semester · CGPA 3.34/4.00",
  availability: "Available for remote internships & junior backend/full-stack roles",
  window: "5:00 PM–2:00 AM UTC+6 (11:00–20:00 UTC)",
  email: "sheikhrobin116981@gmail.com",
  github: "https://github.com/shrobin13",
  linkedin: "https://linkedin.com/in/sheikh-robin",
  codeforces: "https://codeforces.com/profile/sheikhrobin",
  leetcode: "https://leetcode.com/u/sheikhrobin",
  resumeUrl: "/resume.pdf", // TODO: replace public/resume.pdf with final PDF
  resumeTodo: true,
} as const;

export interface SkillCastItem {
  name: string;
  projects: string[];
  isTodo?: boolean;
}

export interface SkillCastGroup {
  category: string;
  items: SkillCastItem[];
}

export const SKILL_CAST: SkillCastGroup[] = [
  {
    category: "Languages",
    items: [
      { name: "TypeScript", projects: ["NoteKoi", "GearUp", "FECPC", "ProEdge"] },
      { name: "JavaScript", projects: ["NoteKoi", "GearUp", "FECPC", "ProEdge", "Global Window Tree"] },
      { name: "C++", projects: ["190+ CP Solutions"] },
      { name: "Java", projects: ["LedgerLens", "ProEdge Platform"] },
      { name: "Python", projects: ["TODO: add project"], isTodo: true },
      { name: "Kotlin", projects: ["NoteKoi", "LedgerLens"] },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node", projects: ["NoteKoi"] },
      { name: "Express", projects: ["NoteKoi", "ProEdge"] },
      { name: "NestJS", projects: ["FECPC"] },
      { name: "REST", projects: ["NoteKoi", "FECPC"] },
      { name: "JWT and RBAC", projects: ["NoteKoi", "GearUp"] },
      { name: "PostgreSQL", projects: ["NoteKoi", "FECPC"] },
      { name: "Prisma", projects: ["NoteKoi"] },
      { name: "Redis", projects: ["NoteKoi"] },
      { name: "MongoDB", projects: ["TODO: add project"], isTodo: true },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "Next.js", projects: ["NoteKoi", "GearUp", "FECPC", "ProEdge Platform"] },
      { name: "React", projects: ["NoteKoi", "GearUp", "FECPC", "ProEdge"] },
      { name: "Tailwind", projects: ["GearUp", "FECPC", "ProEdge"] },
      { name: "TanStack Query", projects: ["GearUp", "ProEdge"] },
    ],
  },
  {
    category: "Tooling",
    items: [
      { name: "Git", projects: ["NoteKoi", "GearUp", "FECPC", "ProEdge"] },
      { name: "Docker Compose", projects: ["NoteKoi", "FECPC"] },
      { name: "Stripe", projects: ["GearUp", "ProEdge"] },
      { name: "Vercel", projects: ["GearUp"] },
      { name: "Postman", projects: ["NoteKoi", "FECPC"] },
      { name: "Linux", projects: ["Hyprland / Global Window Tree"] },
    ],
  },
];

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Writing", href: "/writing" },
  { label: "About", href: "/about" },
  { label: "Uses", href: "/uses" },
] as const;
