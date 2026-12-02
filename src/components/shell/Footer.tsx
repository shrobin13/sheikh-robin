import Link from "next/link";
import { NAV_ITEMS, SITE } from "@/lib/site-data";
import { BackToTop } from "./BackToTop";
import { DinoRunner } from "./DinoRunner";

const EXTERNAL_CHANNELS = [
  { label: "GitHub", href: SITE.github },
  { label: "LinkedIn", href: SITE.linkedin },
  { label: "Codeforces", href: SITE.codeforces },
  { label: "LeetCode", href: SITE.leetcode },
] as const;

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#8A8174]/20 bg-gradient-to-b from-transparent via-[#0B0A09]/60 to-[#0B0A09]/92">
      <div className="mx-auto max-w-6xl px-6 pt-10 pb-14 md:px-10 md:pb-16 space-y-10">
        <DinoRunner />

        <div className="grid grid-cols-1 gap-10 border-t border-[#8A8174]/20 pt-8 md:grid-cols-12 md:gap-8">
          {/* Identity & availability */}
          <div className="space-y-3 md:col-span-6">
            <div className="space-y-1">
              <p className="font-mono text-xs tracking-[0.2em] text-[#F2E9DC] uppercase">
                {SITE.name}
              </p>
              <p className="font-display text-xl text-[#C9A66B] tracking-tight">
                {SITE.role}
              </p>
            </div>

            <div className="flex items-start gap-2.5 pt-1">
              <span
                aria-hidden="true"
                className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#E2552D] shadow-[0_0_8px_rgba(226,85,45,0.75)]"
              />
              <p className="text-xs leading-relaxed text-[#F2E9DC]/85">
                {SITE.availability}
              </p>
            </div>

            <p className="font-mono text-[11px] leading-relaxed tracking-[0.06em] text-[#A89F92]">
              {SITE.location} · Window: {SITE.window}
            </p>
          </div>

          {/* Site navigation */}
          <div className="space-y-3 md:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#8A8174] uppercase">
              Index
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-1 font-mono text-xs tracking-[0.14em] uppercase text-[#A89F92]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#F2E9DC]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={SITE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C9A66B] transition-colors hover:text-[#E2552D]"
                >
                  Resume ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Direct contact & profiles */}
          <div className="space-y-3 md:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#8A8174] uppercase">
              Channels
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-1 font-mono text-xs tracking-[0.14em] uppercase text-[#A89F92]">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-[#E2552D] transition-colors hover:text-[#F2E9DC]"
                >
                  Email
                </a>
              </li>
              {EXTERNAL_CHANNELS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#F2E9DC]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/rss.xml"
                  className="transition-colors hover:text-[#C9A66B]"
                >
                  RSS
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom colophon bar — right-padded on sm+ so fixed Timecode never overlaps */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#8A8174]/15 pt-5 sm:flex-row sm:items-center sm:pr-44">
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#8A8174]">
            © 2026 {SITE.brand} · Press{" "}
            <kbd className="rounded border border-[#8A8174]/35 px-1.5 py-0.5 text-[10px] text-[#A89F92]">
              ⌘K
            </kbd>{" "}
            for palette
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
