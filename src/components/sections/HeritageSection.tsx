"use client";

import { m } from "framer-motion";
import { CactusIcon, CowboyBootIcon } from "@/components/icons/WesternIcons";
import { COMPETITIVE_PROGRAMMING, EDUCATION } from "@/data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeritageSection() {
  return (
    <section id="education" className="grid gap-6 md:grid-cols-2">
      <m.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="flex flex-col justify-between rounded-xl border-2 border-[#4A2C1A] bg-[#FAF2E1] p-6 shadow-[4px_4px_0px_#4A2C1A] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#4A2C1A]"
      >
        <div>
          <div className="flex items-center gap-2 text-[#B84A32]">
            <CowboyBootIcon className="h-4 w-4" />
            <h3 className="font-western-serif text-xs font-bold uppercase tracking-widest">
              Education &amp; Roots
            </h3>
          </div>
          <p className="font-western-serif mt-2 text-lg font-bold text-[#2F1B10]">
            {EDUCATION.degree}
          </p>
          <p className="mt-1 text-sm text-[#5C3A21]">{EDUCATION.institution}</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-2 border-t-2 border-dashed border-[#4A2C1A]/20 pt-4 font-mono text-xs">
          <span className="rounded border border-[#4A2C1A]/40 bg-[#EFE3C8] px-2.5 py-1 font-bold text-[#4A2C1A]">
            {EDUCATION.semester}
          </span>
          <span className="rounded border border-[#B84A32] bg-[#B84A32]/15 px-2.5 py-1 font-bold text-[#9A3B26]">
            {EDUCATION.cgpa}
          </span>
          <span className="rounded border border-[#3F624D]/40 bg-[#3F624D]/10 px-2.5 py-1 font-semibold text-[#2E4A39]">
            {EDUCATION.languages}
          </span>
        </div>
      </m.div>

      <m.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
        className="flex flex-col justify-between rounded-xl border-2 border-[#4A2C1A] bg-[#FAF2E1] p-6 shadow-[4px_4px_0px_#4A2C1A] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#4A2C1A]"
      >
        <div>
          <div className="flex items-center gap-2 text-[#3F624D]">
            <CactusIcon className="h-4 w-4" />
            <h3 className="font-western-serif text-xs font-bold uppercase tracking-widest">
              Competitive Programming
            </h3>
          </div>
          <p className="font-western-serif mt-2 text-lg font-bold text-[#2F1B10]">
            {COMPETITIVE_PROGRAMMING.summary}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#5C3A21]">
            {COMPETITIVE_PROGRAMMING.details}
          </p>
        </div>
        <div className="font-western-serif mt-6 flex flex-wrap gap-5 border-t-2 border-dashed border-[#4A2C1A]/20 pt-4 text-xs font-bold uppercase tracking-wider">
          <a
            href={COMPETITIVE_PROGRAMMING.codeforcesUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[#B84A32] underline decoration-[#B84A32]/50 underline-offset-4 transition hover:text-[#7E2D1C]"
          >
            {COMPETITIVE_PROGRAMMING.codeforcesLabel} &rarr;
          </a>
          <a
            href={COMPETITIVE_PROGRAMMING.leetcodeUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[#3F624D] underline decoration-[#3F624D]/50 underline-offset-4 transition hover:text-[#2E4A39]"
          >
            {COMPETITIVE_PROGRAMMING.leetcodeLabel} &rarr;
          </a>
        </div>
      </m.div>
    </section>
  );
}
