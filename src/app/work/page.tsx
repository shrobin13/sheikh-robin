import type { Metadata } from "next";
import { Suspense } from "react";
import { WorkList } from "@/components/work/WorkList";
import { getAllProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Full-stack, backend, frontend, and Android projects built by Sheikh Nashid Mahmud Robin.",
};

export default function WorkPage() {
  const projects = getAllProjects();

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
      <p className="font-mono text-xs tracking-[0.24em] text-[#8A8174] uppercase">
        SCENE 02 — ARCHIVE
      </p>
      <h1 className="mt-4 font-display text-5xl md:text-7xl tracking-tight text-[#f3eadc]">
        Selected Work
      </h1>
      <p className="mt-4 max-w-2xl text-base text-[#8A8174]">
        Production APIs, multi-role web applications, and local-first mobile
        systems. Filter by discipline or open any frame for architecture notes.
      </p>

      <Suspense
        fallback={
          <p className="mt-10 font-mono text-xs text-[#8A8174]">
            Loading archive...
          </p>
        }
      >
        <WorkList projects={projects} />
      </Suspense>
    </section>
  );
}
