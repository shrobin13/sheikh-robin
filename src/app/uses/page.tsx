import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Uses",
  description:
    "Operating system, tiling window workflow, languages, databases, and tooling used by Sheikh Robin.",
};

const USES_GROUPS = [
  {
    title: "Workstation & Environment",
    items: [
      {
        name: "Linux (Hyprland)",
        note: "Keyboard-first tiling window manager setup for fast terminal and editor switching.",
      },
      {
        name: "Hardware Specs",
        note: "TODO: add exact machine & peripheral specs",
      },
    ],
  },
  {
    title: "Backend & Data",
    items: [
      {
        name: "TypeScript + Node.js",
        note: "Primary runtime for Express and NestJS REST APIs.",
      },
      {
        name: "PostgreSQL + Prisma",
        note: "Relational modeling, migrations, and transactional queries.",
      },
      {
        name: "Redis",
        note: "Session/refresh token tracking and read-through caching.",
      },
      {
        name: "Docker Compose",
        note: "Reproducible local Postgres and Redis stacks.",
      },
    ],
  },
  {
    title: "Frontend & Mobile",
    items: [
      {
        name: "Next.js + React + Tailwind CSS",
        note: "App Router applications with strict TypeScript.",
      },
      {
        name: "TanStack Query",
        note: "Server-state caching and invalidation.",
      },
      {
        name: "Kotlin + Android SDK",
        note: "Offline-first Android builds like LedgerLens.",
      },
    ],
  },
  {
    title: "Tooling & Shipping",
    items: [
      {
        name: "Git & GitHub",
        note: "Branch-based workflows and pull request reviews.",
      },
      {
        name: "Postman & Stripe",
        note: "API endpoint verification and payment flow integration.",
      },
      {
        name: "Vercel",
        note: "Frontend preview and production deployments.",
      },
    ],
  },
];

export default function UsesPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
      <p className="font-mono text-xs tracking-[0.24em] text-[#8A8174] uppercase">
        SCENE 04 — INVENTORY
      </p>
      <h1 className="mt-4 font-display text-5xl md:text-7xl tracking-tight text-[#f3eadc]">
        Uses
      </h1>
      <p className="mt-4 max-w-2xl text-base text-[#8A8174]">
        The daily stack, tiling-window environment, and backend tooling behind
        my projects.
      </p>

      <div className="mt-12 space-y-12">
        {USES_GROUPS.map((group, gIdx) => (
          <Reveal key={group.title} delay={gIdx * 0.05}>
            <div className="grid grid-cols-1 gap-6 border-t border-[#8A8174]/25 pt-8 md:grid-cols-12">
              <h2 className="font-mono text-xs tracking-[0.2em] text-[#e8b872] uppercase md:col-span-4">
                {group.title}
              </h2>

              <div className="divide-y divide-[#8A8174]/15 md:col-span-8">
                {group.items.map((item) => (
                  <div key={item.name} className="py-4 first:pt-0">
                    <h3 className="text-base font-medium text-[#f3eadc]">
                      {item.name}
                    </h3>
                    <p
                      className={`mt-1 text-sm ${
                        item.note.startsWith("TODO")
                          ? "font-mono text-xs text-[#ff7a3d]"
                          : "text-[#8A8174]"
                      }`}
                    >
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
