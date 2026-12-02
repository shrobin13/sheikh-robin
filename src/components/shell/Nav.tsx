"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, SITE } from "@/lib/site-data";

export function Nav() {
  const pathname = usePathname();

  const handleOpenPalette = () => {
    window.dispatchEvent(new CustomEvent("noir:open-palette"));
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#8A8174]/20 bg-[#0B0A09]/85 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#E2552D] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-[#0B0A09]"
      >
        Skip to content
      </a>

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10"
      >
        <Link
          href="/"
          className="whitespace-nowrap font-mono text-xs tracking-[0.22em] text-[#F2E9DC] uppercase transition-colors hover:text-[#E2552D]"
        >
          {SITE.brand}
          <span className="text-[#E2552D]">.</span>
        </Link>

        <div className="flex items-center gap-5 md:gap-7">
          <ul className="flex items-center gap-4 md:gap-6">
            {NAV_ITEMS.filter((item) => item.href !== "/").map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`font-mono text-xs tracking-[0.16em] uppercase transition-colors ${
                      isActive
                        ? "text-[#F2E9DC] underline decoration-[#E2552D] decoration-2 underline-offset-8"
                        : "text-[#A89F92] hover:text-[#F2E9DC]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden sm:flex items-center gap-3 border-l border-[#8A8174]/25 pl-4">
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
              className="font-mono text-xs tracking-[0.14em] text-[#A89F92] border border-[#8A8174]/30 px-2 py-1 transition-colors hover:border-[#E2552D] hover:text-[#F2E9DC]"
            >
              ⌘K
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
