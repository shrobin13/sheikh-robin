"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { getLenis } from "@/lib/lenis";

export function Wordmark() {
  const pathname = usePathname();

  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    if (pathname !== "/") return;
    e.preventDefault();
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Back to top"
      className="whitespace-nowrap font-mono text-xs uppercase tracking-[0.2em] text-[var(--fg)] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--sand)]"
    >
      Sheikh Robin<span className="text-[var(--ember)]">.</span>
    </Link>
  );
}
