"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Terminal } from "@/components/home/Terminal";
import { Magnetic } from "@/components/motion/Magnetic";
import { SplitLine } from "@/components/motion/SplitLine";
import { ease } from "@/lib/motion";
import { useAppReducedMotion } from "@/lib/reduced-motion";
import { SITE } from "@/lib/site-data";

interface DhakaStatus {
  timeLabel: string;
  isOnline: boolean;
}

function getDhakaStatus(): DhakaStatus {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minute = parts.find((p) => p.type === "minute")?.value ?? "00";
  const isOnline = hour >= 17 || hour < 2;

  return {
    timeLabel: `${String(hour).padStart(2, "0")}:${minute}`,
    isOnline,
  };
}

function MaskedRise({
  children,
  index,
  reducedMotion,
}: {
  children: React.ReactNode;
  index: number;
  reducedMotion: boolean;
}) {
  return (
    <div className="overflow-hidden pb-[0.15em] leading-[1.3]">
      <motion.div
        initial={reducedMotion ? false : { y: "100%", opacity: 0.01 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : {
                duration: 0.8,
                delay: 0.45 + index * 0.08,
                ease,
              }
        }
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

export function Hero() {
  const reducedMotion = useAppReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const [dhaka, setDhaka] = useState<DhakaStatus | null>(null);

  useEffect(() => {
    const update = () => setDhaka(getDhakaStatus());
    const raf = requestAnimationFrame(update);
    const interval = window.setInterval(update, 60_000);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(interval);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Only the headline fades and scales on scroll; facts, buttons, and terminal stay at opacity 1
  const headOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const headScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.06]);
  const termY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative isolate min-h-[calc(100svh-4rem)] pt-[9svh] pb-12"
    >
      <div aria-hidden="true" className="hero-blur" />

      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <p className="font-mono text-xs tracking-[0.22em] text-[#A89F92] uppercase">
          SCENE 01 — INTRO
        </p>

        <motion.div
          style={
            reducedMotion
              ? undefined
              : { opacity: headOpacity, scale: headScale }
          }
          className="mt-3 origin-top-left will-change-transform"
        >
          <h1
            id="hero-heading"
            className="font-display text-[clamp(2.75rem,min(7vw,11svh),7.5rem)] leading-[0.94] tracking-[-0.03em] text-[#F2E9DC]"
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

        {/* Two-column grid: left = stacked facts + CTAs, right = /api/robin terminal */}
        <div className="mt-6 grid grid-cols-1 items-start gap-8 border-t border-[#F2E9DC]/15 pt-6 lg:mt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          {/* Left column: name, role, live availability, buttons */}
          <div className="space-y-3">
            <MaskedRise index={0} reducedMotion={reducedMotion}>
              <p className="font-mono text-sm md:text-base tracking-[0.15em] text-[#F2E9DC] uppercase md:whitespace-nowrap">
                {SITE.name}
              </p>
            </MaskedRise>

            <MaskedRise index={1} reducedMotion={reducedMotion}>
              <p className="text-base md:text-lg text-[#C9A66B]">{SITE.role}</p>
            </MaskedRise>

            <MaskedRise index={2} reducedMotion={reducedMotion}>
              <div className="space-y-1 text-[13px] leading-[1.4]">
                <p className="flex flex-wrap items-center gap-2 text-[#F2E9DC]">
                  <span
                    aria-hidden="true"
                    className={`inline-block h-2 w-2 rounded-full ${
                      dhaka?.isOnline ? "bg-[#4ADE80]" : "bg-[#C9A66B]"
                    }`}
                  />
                  <span className="font-medium">
                    {dhaka
                      ? dhaka.isOnline
                        ? "Online now"
                        : "Back at 17:00 UTC+6"
                      : "Available UTC+6"}
                  </span>
                  {dhaka && (
                    <span className="font-mono text-xs text-[#A89F92]">
                      · Dhaka {dhaka.timeLabel} (UTC+6)
                    </span>
                  )}
                </p>
                <p className="text-xs text-[#A89F92]">Works {SITE.window}</p>
              </div>
            </MaskedRise>

            <MaskedRise index={3} reducedMotion={reducedMotion}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Magnetic radius={80}>
                  <motion.a
                    href={SITE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                    className="group relative inline-flex items-center gap-2.5 overflow-hidden border border-[#E2552D] bg-[#E2552D] px-6 py-3 font-mono text-xs font-semibold tracking-[0.18em] text-[#0B0A09] uppercase transition-opacity duration-200 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#E2552D]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#F2E9DC]/25 to-transparent opacity-0 transition-[transform,opacity] duration-500 ease-out group-hover:translate-x-full group-hover:opacity-100 motion-reduce:hidden"
                    />
                    <span className="relative">Open resume</span>
                    <span
                      aria-hidden="true"
                      className="relative inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                    >
                      ↗
                    </span>
                  </motion.a>
                </Magnetic>

                <Magnetic radius={80}>
                  <motion.a
                    href={`mailto:${SITE.email}`}
                    whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                    className="group relative inline-flex items-center gap-2.5 border border-[#8A8174]/45 bg-[#0B0A09]/60 px-6 py-3 font-mono text-xs font-medium tracking-[0.18em] text-[#F2E9DC] uppercase backdrop-blur-sm transition-[border-color,color,background-color] duration-200 hover:border-[#E2552D] hover:bg-[#E2552D]/10 hover:text-[#F2E9DC] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#E2552D]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 bg-[#E2552D] transition-transform duration-200 group-hover:scale-125 motion-reduce:transition-none"
                    />
                    <span>Email Robin</span>
                    <span
                      aria-hidden="true"
                      className="inline-block text-[#C9A66B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#E2552D] motion-reduce:transition-none"
                    >
                      →
                    </span>
                  </motion.a>
                </Magnetic>
              </div>
            </MaskedRise>
          </div>

          {/* Right column: top-aligned terminal with gentle parallax, opacity stays 1 */}
          <motion.div
            style={reducedMotion ? undefined : { y: termY }}
            className="will-change-transform"
          >
            <Terminal />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
