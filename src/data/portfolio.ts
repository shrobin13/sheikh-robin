import type {
  Category,
  CompetitiveProgrammingInfo,
  EducationInfo,
  NavLink,
  ProfileInfo,
  Project,
  SkillGroup,
} from "@/types/portfolio";

export const PROFILE: ProfileInfo = {
  brandName: "SHEIKH ROBIN",
  brandSuffix: ".DEV",
  fullName: "Sheikh Nashid Mahmud Robin",
  locationBadge: "Faridpur, Bangladesh · B.Sc. CSE (5th Semester)",
  location: "Faridpur, Bangladesh",
  phone: "+8801721878483",
  email: "sheikhrobin116981@gmail.com",
  githubUrl: "https://github.com/shrobin13",
  linkedinUrl: "https://linkedin.com/in/sheikh-robin",
  portraitUrl: "/SheikhRobin.png",
  portraitCaption: "SHEIKH ROBIN // FARIDPUR, BD",
  headlinePrefix: "Full-Stack & Backend Builder Crafting",
  headlineHighlight: "TypeScript APIs",
  headlineSuffix: "& Next.js Web Apps.",
  bio: "Computer Science and Engineering student building rugged, production-ready web applications with TypeScript, Node.js, Express.js, NestJS, React, Next.js, and PostgreSQL. Grounded in REST APIs, JWT/RBAC authentication, Redis, team GitHub workflows, and independent remote work.",
  availability:
    "Available for remote software engineering internships (including 5:00 PM – 2:00 AM BST shifts) and junior backend/full-stack roles.",
};

export const NAV_LINKS: NavLink[] = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#stack" },
  { label: "Heritage", href: "#education" },
  { label: "Dispatch", href: "#contact" },
];

export const PROJECT_CATEGORIES: Category[] = [
  "All",
  "Full-Stack & Backend",
  "Frontend",
  "Android",
];

export const PROJECTS: Project[] = [
  {
    id: "notekoi",
    title: "NoteKoi: Academic Resource-Sharing Platform",
    period: "2026",
    tagline:
      "Centralized academic file-sharing API and platform built for multi-college use.",
    category: "Full-Stack & Backend",
    stack: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma ORM",
      "Redis",
      "Next.js",
    ],
    highlights: [
      "Built a REST API with role-based access control (RBAC) supporting six distinct user roles across colleges.",
      "Implemented JWT access/refresh tokens, email OTP verification, review queues, and user notifications with PostgreSQL, Prisma, and Redis.",
    ],
    githubUrl:
      "https://github.com/shrobin13/NoteKoi---A-Centralized-Resource-Sharing-Platform",
  },
  {
    id: "gearup",
    title: "GearUp: Equipment Rental Marketplace",
    period: "2026",
    tagline:
      "Multi-role rental marketplace frontend with caching and Stripe checkout.",
    category: "Frontend",
    stack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "Stripe",
      "Vercel",
    ],
    highlights: [
      "Built role-specific interfaces for customers, providers, and admins with route guards and persistent login.",
      "Integrated TanStack Query for server-state caching, form validation, and an end-to-end Stripe payment flow.",
    ],
    githubUrl: "https://github.com/shrobin13/b7a5-frontend-gearup",
    liveUrl: "https://gearup-lilac.vercel.app",
  },
  {
    id: "fecpc",
    title: "FECPC: Programming Club Platform",
    period: "Nov 2026",
    tagline:
      "Collaborative full-stack web platform for Faridpur Engineering College Programming Club.",
    category: "Full-Stack & Backend",
    stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Git / PRs"],
    highlights: [
      "Second-largest contributor on a 3-person engineering team collaborating via Git branches and GitHub pull requests.",
      "Built Next.js and TypeScript modules for event management, alumni, announcements, polls, members, and club finance.",
    ],
    githubUrl: "https://github.com/Rafi-Sama/FECPC",
  },
  {
    id: "ledgerlens",
    title: "LedgerLens",
    period: "2026",
    tagline: "Offline-first personal finance and receipt tracker for Android.",
    category: "Android",
    stack: ["Kotlin", "Java", "Android SDK", "Local Storage"],
    highlights: [
      "Designed around local-first reliability with zero dependency on constant network connectivity.",
      "Developed iteratively through phased architectural specifications.",
    ],
  },
];

export const SKILLS: SkillGroup[] = [
  {
    group: "Languages",
    items: [
      "TypeScript",
      "JavaScript (ES6+)",
      "C++",
      "Java",
      "Python",
      "Kotlin",
    ],
  },
  {
    group: "Backend & Databases",
    items: [
      "Node.js",
      "Express.js",
      "NestJS",
      "REST APIs",
      "JWT & RBAC",
      "PostgreSQL",
      "Prisma ORM",
      "Redis",
      "MongoDB (basics)",
    ],
  },
  {
    group: "Frontend",
    items: [
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "TanStack Query",
      "HTML5",
      "CSS3",
    ],
  },
  {
    group: "Tools & Environment",
    items: [
      "Git & GitHub",
      "Docker Compose",
      "Stripe",
      "Vercel",
      "Postman",
      "Linux (Hyprland)",
    ],
  },
];

export const EDUCATION: EducationInfo = {
  degree: "B.Sc. in Computer Science and Engineering",
  institution: "Faridpur Engineering College, Bangladesh",
  semester: "5th Semester",
  cgpa: "CGPA: 3.34 / 4.00",
  languages: "Bengali (Native) · English (Proficient)",
};

export const COMPETITIVE_PROGRAMMING: CompetitiveProgrammingInfo = {
  summary: "190+ Algorithmic Problems Solved in C++",
  details:
    "151 problems solved on Codeforces and 40+ on LeetCode, focusing on dynamic programming, combinatorics, and greedy algorithms.",
  codeforcesUrl: "https://codeforces.com/profile/sheikhrobin",
  codeforcesLabel: "Codeforces (151)",
  leetcodeUrl: "https://leetcode.com/u/sheikhrobin",
  leetcodeLabel: "LeetCode (40+)",
};
