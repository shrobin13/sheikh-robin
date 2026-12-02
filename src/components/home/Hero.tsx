"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Terminal } from "@/components/home/Terminal";
import { SplitLine } from "@/components/motion/SplitLine";
import { useAppReducedMotion } from "@/lib/reduced-motion";
import { SITE } from "@/lib/site-data";

export function Hero() {
  const reducedMotion = useAppReducedMotion();
  const runwayRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const headlineScale = useTransform(scrollYProgress, [0, 0.6], [1, 1.08]);
  const headlineY = useTransform(scrollYProgress, [0, 0.6], [0, -80]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const barScaleY = useTransform(scrollYProgress, [0, 0.6], [1, 1.6]);

  return (
    <section
      ref={runwayRef}
      aria-labelledby="hero-heading"
      className={reducedMotion ? "relative" : "relative h-[160svh]"}
    >
      <div
        className={
          reducedMotion
            ? "mx-auto flex min-h-svh max-w-6xl flex-col justify-between px-6 py-8 md:px-10"
            : "sticky top-0 mx-auto flex h-svh max-w-6xl flex-col justify-between overflow-hidden px-6 py-6 md:px-10 md:py-8"
        }
      >
        {/* Top 2.2:1 letterbox bar */}
        <motion.div
          aria-hidden="true"
          style={reducedMotion ? undefined : { scaleY: barScaleY }}
          className="h-4 w-full origin-top bg-[#060505] border-b border-[#8A8174]/20 md:h-6 will-change-transform"
        />

        <div className="my-auto py-4">
          <p className="font-mono text-xs tracking-[0.22em] text-[#8A8174] uppercase">
            SCENE 01 — INTRO
          </p>

          <motion.div
            style={
              reducedMotion
                ? undefined
                : {
                    scale: headlineScale,
                    y: headlineY,
                    opacity: headlineOpacity,
                  }
            }
            className="mt-4 origin-top-left will-change-transform"
          >
            <h1
              id="hero-heading"
              className="font-display text-[clamp(2.75rem,8.2vw,8.25rem)] leading-[0.94] tracking-[-0.03em] text-[#F2E9DC]"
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

          {/* 3-item facts strip + API terminal aligned on one baseline row */}
          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#8A8174]/25 pt-6 lg:grid-cols-12 lg:items-end">
            <div className="space-y-5 lg:col-span-7">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-xs tracking-[0.18em] text-[#8A8174] uppercase">
                    Role
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#F2E9DC]">
                    {SITE.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#8A8174]">{SITE.role}</p>
                </div>

                <div>
                  <p className="font-mono text-xs tracking-[0.18em] text-[#8A8174] uppercase">
                    Stack
                  </p>
                  <p className="mt-1 text-sm text-[#F2E9DC]">
                    <span className="underline decoration-[#E2552D] decoration-2 underline-offset-4">
                      TypeScript APIs
                    </span>{" "}
                    · Node · Next.js · PostgreSQL
                  </p>
                </div>

                <div>
                  <p className="font-mono text-xs tracking-[0.18em] text-[#8A8174] uppercase">
                    Availability
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#C9A66B]">
                    {SITE.window}
                  </p>
                  <p className="mt-0.5 text-xs text-[#8A8174]">
                    Remote internships &amp; junior roles
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5">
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
              </div>
            </div>

            <div className="lg:col-span-5">
              <Terminal />
            </div>
          </div>
        </div>

        {/* Bottom 2.2:1 letterbox bar */}
        <motion.div
          aria-hidden="true"
          style={reducedMotion ? undefined : { scaleY: barScaleY }}
          className="h-4 w-full origin-bottom bg-[#060505] border-t border-[#8A8174]/20 md:h-6 will-change-transform"
        />
      </div>
    </section>
  );
}
