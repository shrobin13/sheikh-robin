"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Terminal } from "@/components/home/Terminal";
import { SplitLine } from "@/components/motion/SplitLine";
import { useAppReducedMotion } from "@/lib/reduced-motion";
import { SITE } from "@/lib/site-data";

export function Hero() {
  const reducedMotion = useAppReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const headlineScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  return (
    <section
      ref={containerRef}
      aria-labelledby="hero-heading"
      className="relative mx-auto max-w-6xl px-6 pt-16 pb-20 md:px-10 md:pt-24 md:pb-28"
    >
      <p className="font-mono text-xs tracking-[0.24em] text-[#8A8174] uppercase">
        SCENE 01 — INTRO
      </p>

      <motion.div
        style={
          reducedMotion
            ? undefined
            : { scale: headlineScale, opacity: headlineOpacity }
        }
        className="mt-6 origin-top-left will-change-transform"
      >
        <h1
          id="hero-heading"
          className="font-display text-[clamp(3rem,9vw,9rem)] leading-[0.94] tracking-[-0.03em] text-[#F2E9DC]"
        >
          <SplitLine
            lines={[
              { text: "I build backends" },
              { text: "that hold up, and", highlight: "hold up" },
              { text: "interfaces that feel effortless." },
            ]}
          />
        </h1>
      </motion.div>

      {/* Facts strip + API terminal */}
      <div className="mt-14 grid grid-cols-1 gap-10 border-t border-[#8A8174]/25 pt-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-7">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#8A8174] uppercase">
                Engineer
              </p>
              <p className="mt-1.5 text-base font-medium text-[#F2E9DC]">
                {SITE.name}
              </p>
              <p className="mt-0.5 text-sm text-[#8A8174]">{SITE.role}</p>
            </div>

            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#8A8174] uppercase">
                Availability
              </p>
              <p className="mt-1.5 text-sm text-[#F2E9DC]">
                {SITE.availability}
              </p>
              <p className="mt-0.5 font-mono text-xs text-[#C9A66B]">
                {SITE.window}
              </p>
            </div>
          </div>

          <div className="border-t border-[#8A8174]/15 pt-5">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#8A8174] uppercase">
              Core Stack
            </p>
            <p className="mt-1.5 text-sm text-[#F2E9DC]">
              <span className="underline decoration-[#E2552D] decoration-2 underline-offset-4">
                TypeScript APIs
              </span>{" "}
              · Node.js · Express · NestJS · Next.js · PostgreSQL · Redis
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href={SITE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#E2552D] px-5 py-2.5 font-mono text-xs font-medium tracking-[0.16em] text-[#0B0A09] uppercase transition-opacity hover:opacity-90"
            >
              <span>Open Resume</span>
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-2 border-b border-[#8A8174]/50 pb-1 font-mono text-xs tracking-[0.16em] text-[#F2E9DC] uppercase transition-colors hover:border-[#E2552D] hover:text-[#E2552D]"
            >
              <span>Email Robin</span>
            </a>

            <span className="font-mono text-[11px] text-[#8A8174]">
              (Resume PDF: TODO placeholder)
            </span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <Terminal />
        </div>
      </div>
    </section>
  );
}
