"use client";

import { m } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ContactSection() {
  return (
    <m.section
      id="contact"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="rounded-xl border-2 border-[#4A2C1A] bg-gradient-to-br from-[#B84A32] to-[#8C3320] p-8 text-[#FAF2E1] shadow-[6px_6px_0px_#4A2C1A] sm:p-10"
    >
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <p className="font-western-serif text-xs font-bold uppercase tracking-[0.2em] text-[#FAF2E1]/95">
            Send a Dispatch
          </p>
          <h2 className="font-western-display text-2xl sm:text-3xl">
            Let&apos;s Build Something That Lasts.
          </h2>
          <p className="font-western-serif max-w-lg text-sm text-[#FAF2E1]">
            {PROFILE.availability}
          </p>
          <p className="pt-1 font-mono text-xs text-[#FAF2E1]/95">
            {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-western-serif rounded border-2 border-[#4A2C1A] bg-[#FAF2E1] px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-[#2F1B10] shadow-[3px_3px_0px_#4A2C1A] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#EFE3C8] hover:shadow-[4px_4px_0px_#4A2C1A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            Email Me
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="font-western-serif rounded border-2 border-[#FAF2E1] bg-transparent px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-[#FAF2E1] transition hover:bg-[#FAF2E1]/10 active:translate-x-[1px] active:translate-y-[1px]"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </m.section>
  );
}
