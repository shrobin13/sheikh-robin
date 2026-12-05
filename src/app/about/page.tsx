import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { SITE } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, current focus, and combined engineering timeline for Sheikh Nashid Mahmud Robin.",
};

interface TimelineEntry {
  period: string;
  track: "Education" | "Project" | "Competitive Programming";
  title: string;
  detail: string;
}

const TIMELINE: TimelineEntry[] = [
  {
    period: "Current · 5th Sem",
    track: "Education",
    title: "B.Sc. in Computer Science & Engineering",
    detail:
      "Faridpur Engineering College, Bangladesh. Maintaining a 3.34 / 4.00 CGPA while shipping full-stack and backend systems.",
  },
  {
    period: "2026",
    track: "Project",
    title: "NoteKoi — Academic Resource-Sharing Platform",
    detail:
      "Authored the Prisma 7 schema, migrations, and Google Drive wiring for the Express + PostgreSQL + Redis backend, and built the 8-phase Kotlin + Jetpack Compose Android client.",
  },
  {
    period: "2026",
    track: "Project",
    title: "GearUp — Equipment Rental Marketplace",
    detail:
      "Frontend engineer. Built role-specific interfaces, route guards, TanStack Query caching, and Stripe checkout in Next.js and TypeScript.",
  },
  {
    period: "2026",
    track: "Project",
    title: "FECPC — Programming Club Platform",
    detail:
      "Second-largest contributor (28 commits) in a 3-person team. Built Next.js + TypeScript modules for events, alumni cards, finance, announcements, ideas, and polls backed by NestJS and PostgreSQL.",
  },
  {
    period: "2026",
    track: "Project",
    title: "LedgerLens — Offline-First Android Tracker",
    detail:
      "Built a local-first personal finance and receipt tracker in Kotlin and Java on the Android SDK.",
  },
  {
    period: "2025",
    track: "Project",
    title: "ProEdge — E-Commerce Storefront & Platform",
    detail:
      "Contributed 104 commits across the React 19 + Vite + TanStack Query + Stripe storefront, plus the Next.js 15 + Spring Boot platform migration.",
  },
  {
    period: "Ongoing",
    track: "Competitive Programming",
    title: "190+ Algorithmic Problems Solved in C++",
    detail:
      "151 problems solved on Codeforces and 40+ on LeetCode, focusing on dynamic programming, combinatorics, and greedy algorithms.",
  },
];

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
      <p className="font-mono text-xs tracking-[0.24em] text-[#8A8174] uppercase">
        SCENE 04 — DOSSIER
      </p>
      <h1 className="mt-4 font-display text-5xl md:text-7xl tracking-tight text-[#f3eadc]">
        About Robin
      </h1>

      {/* Short story */}
      <div className="mt-10 grid grid-cols-1 gap-10 border-t border-[#8A8174]/25 pt-10 md:grid-cols-12">
        <div className="space-y-4 text-base leading-relaxed text-[#f3eadc]/85 md:col-span-7">
          <p>
            I&apos;m <strong className="text-[#f3eadc]">{SITE.name}</strong>, a
            Computer Science &amp; Engineering undergraduate at Faridpur
            Engineering College in Bangladesh. I gravitate toward backend
            architecture—relational schemas, authentication boundaries, and
            predictable TypeScript APIs—paired with clean, restrained Next.js
            interfaces.
          </p>
          <p>
            Whether I&apos;m designing a six-role RBAC matrix for NoteKoi,
            collaborating on pull requests with a three-person team on FECPC, or
            debugging dynamic programming transitions in C++, I care about
            systems that hold up under real constraints.
          </p>
        </div>

        {/* Now block */}
        <aside
          aria-labelledby="now-heading"
          className="filmy-glass border-t border-[#ff7a3d] p-6 md:col-span-5"
        >
          <p
            id="now-heading"
            className="font-mono text-xs tracking-[0.2em] text-[#ff7a3d] uppercase"
          >
            NOW · UTC+6
          </p>
          <ul className="mt-4 space-y-3 text-sm text-[#f3eadc]/85">
            <li>
              Open to remote software engineering internships and junior
              backend / full-stack roles.
            </li>
            <li>
              Working window:{" "}
              <span className="font-mono text-xs text-[#e8b872]">
                {SITE.window}
              </span>
            </li>
            <li>
              Finishing 5th semester B.Sc. CSE coursework and sharpening C++
              problem solving.
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-4 border-t border-[#8A8174]/20 pt-4 font-mono text-xs uppercase">
            <a
              href={SITE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#ff7a3d] hover:underline"
            >
              Resume ↗
            </a>
            <Link href="/uses" className="text-[#e8b872] hover:text-[#f3eadc]">
              /uses →
            </Link>
          </div>
        </aside>
      </div>

      {/* Combined Timeline */}
      <div className="mt-20 border-t border-[#8A8174]/25 pt-10">
        <p className="font-mono text-xs tracking-[0.22em] text-[#8A8174] uppercase">
          COMBINED TIMELINE
        </p>
        <h2 className="mt-2 font-display text-3xl md:text-4xl text-[#f3eadc]">
          Education, Projects &amp; Competitive Programming
        </h2>

        <div className="mt-8 divide-y divide-[#8A8174]/20 border-b border-[#8A8174]/20">
          {TIMELINE.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.04}>
              <div className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-baseline">
                <div className="font-mono text-xs tracking-[0.14em] text-[#8A8174] md:col-span-3">
                  <span className="block text-[#f3eadc]">{item.period}</span>
                  <span className="mt-1 block text-[#e8b872] uppercase">
                    {item.track}
                  </span>
                </div>
                <div className="md:col-span-9">
                  <h3 className="font-display text-2xl text-[#f3eadc]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#8A8174]">
                    {item.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
