import Link from "next/link";
import { SITE } from "@/lib/site-data";
import { DinoRunner } from "./DinoRunner";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#8A8174]/20 bg-transparent">
      <div className="mx-auto max-w-6xl px-6 pt-8 pb-10 md:px-10 space-y-8">
        <DinoRunner />

        <div className="flex flex-col gap-6 border-t border-[#8A8174]/15 pt-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p className="font-mono text-xs tracking-[0.18em] text-[#F2E9DC] uppercase">
              {SITE.name}
            </p>
            <p className="font-mono text-xs text-[#A89F92]">
              {SITE.location} · Window: {SITE.window}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-mono text-xs tracking-[0.14em] uppercase text-[#A89F92]">
            <a
              href={`mailto:${SITE.email}`}
              className="transition-colors hover:text-[#E2552D]"
            >
              Email
            </a>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F2E9DC]"
            >
              GitHub
            </a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F2E9DC]"
            >
              LinkedIn
            </a>
            <Link
              href="/rss.xml"
              className="transition-colors hover:text-[#C9A66B]"
            >
              RSS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
