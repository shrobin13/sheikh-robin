export type Category = "All" | "Full-Stack & Backend" | "Frontend" | "Android";

export interface Project {
  id: string;
  title: string;
  period: string;
  tagline: string;
  category: Exclude<Category, "All">;
  stack: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  screenshotUrl?: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ProfileInfo {
  brandName: string;
  brandSuffix: string;
  fullName: string;
  locationBadge: string;
  location: string;
  phone: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  portraitUrl: string;
  portraitCaption: string;
  headlinePrefix: string;
  headlineHighlight: string;
  headlineSuffix: string;
  bio: string;
  availability: string;
}

export interface EducationInfo {
  degree: string;
  institution: string;
  semester: string;
  cgpa: string;
  languages: string;
}

export interface CompetitiveProgrammingInfo {
  summary: string;
  details: string;
  codeforcesUrl: string;
  codeforcesLabel: string;
  leetcodeUrl: string;
  leetcodeLabel: string;
}
