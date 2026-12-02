"use client";

import { SITE } from "@/lib/site-data";
import { ColourToggle } from "./ColourToggle";
import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";
import { Wordmark } from "./Wordmark";

const MOBILE_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/writing", label: "Writing" },
  { href: "/about", label: "About" },
  { href: "/uses", label: "Uses" },
  { href: "/resume.pdf", label: "Resume" },
];

export function Nav() {
  const handleOpenPalette = () => {
    window.dispatchEvent(new CustomEvent("noir:open-palette"));
  };

  return (
    <header className="sticky top-0 z-[60] border-b border-[#8A8174]/20 bg-transparent backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#E2552D] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-[#0B0A09]"
      >
        Skip to content
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <Wordmark />

        <div className="flex items-center gap-5 md:gap-7">
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-5 md:gap-8"
          >
            <NavLink href="/work">Work</NavLink>
            <NavLink href="/writing">Writing</NavLink>
            <NavLink href="/about">About</NavLink>
            <NavLink href="/uses">Uses</NavLink>
          </nav>

          <ColourToggle />

          <div className="hidden md:flex items-center gap-3 border-l border-[#8A8174]/25 pl-4">
            <a
              href={SITE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Resume PDF (TODO: replace placeholder)"
              className="font-mono text-xs tracking-[0.14em] uppercase text-[#C9A66B] transition-colors hover:text-[#E2552D]"
            >
              Resume ↗
            </a>
            <button
              type="button"
              onClick={handleOpenPalette}
              aria-label="Open command palette (Ctrl+K or Cmd+K)"
              className="hidden md:inline-flex font-mono text-xs tracking-[0.14em] text-[#A89F92] border border-[#8A8174]/30 px-2 py-1 transition-colors hover:border-[#E2552D] hover:text-[#F2E9DC]"
            >
              ⌘K
            </button>
          </div>

          <MobileMenu links={MOBILE_LINKS} />
        </div>
      </div>
    </header>
  );
}
