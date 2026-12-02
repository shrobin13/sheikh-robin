"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Magnetic } from "@/components/motion/Magnetic";
import { useAppReducedMotion } from "@/lib/reduced-motion";
import { SITE } from "@/lib/site-data";

const CTA_WORDS = ["Let's", "build", "something."];

const CREDIT_LINES = [
  { role: "Written, built and deployed by", name: "Sheikh Robin" },
  { role: "Backend", name: "Node.js · Express · NestJS · PostgreSQL · Redis" },
  { role: "Frontend", name: "Next.js · React · TypeScript · Tailwind" },
  { role: "Android", name: "Kotlin · Java · Local-First" },
];

export function Credits() {
  const reducedMotion = useAppReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const creditsY = useTransform(scrollYProgress, [0, 0.8], ["60svh", "-110%"]);
  const creditsOpacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.65, 0.8],
    [0, 1, 1, 0]
  );

  const ctaOpacity = useTransform(scrollYProgress, [0.72, 0.86], [0, 1]);
  const ctaY = useTransform(scrollYProgress, [0.72, 0.88], [28, 0]);

  if (reducedMotion) {
    return (
      <section
        aria-labelledby="credits-heading"
        className="mx-auto max-w-6xl px-6 py-20 md:px-10 text-center"
      >
        <div className="space-y-4 border-t border-[#8A8174]/25 pt-14">
          <p className="font-mono text-xs tracking-[0.22em] text-[#8A8174] uppercase">
            FINALE — CREDITS
          </p>
          <p className="text-sm text-[#C9A66B]">
            Written, built and deployed by Sheikh Robin · Backend · Frontend ·
            Android
          </p>
          <h2
            id="credits-heading"
            className="font-display text-5xl sm:text-7xl tracking-tight text-[#F2E9DC]"
          >
            Let&apos;s build <span className="italic text-[#E2552D]">something.</span>
          </h2>
          <p className="text-sm text-[#8A8174]">
            Available {SITE.window} · Remote internships &amp; junior roles
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 pt-4">
            <a
              href={`mailto:${SITE.email}`}
              className="bg-[#E2552D] px-7 py-3.5 font-mono text-xs font-medium tracking-[0.2em] text-[#0B0A09] uppercase"
            >
              Email Robin →
            </a>
            <a
              href={SITE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs tracking-[0.18em] text-[#C9A66B] uppercase border-b border-[#C9A66B]/40 pb-1"
            >
              Resume PDF ↗
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-labelledby="credits-heading"
      className="relative h-[260svh]"
    >
      <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden px-6">
        {/* Rolling credits */}
        <motion.div
          style={{ y: creditsY, opacity: creditsOpacity }}
          className="pointer-events-none absolute inset-x-0 flex flex-col items-center gap-10 text-center will-change-transform"
        >
          {CREDIT_LINES.map((item) => (
            <div key={item.role} className="space-y-1.5 px-4">
              <p className="font-mono text-xs tracking-[0.22em] text-[#8A8174] uppercase">
                {item.role}
              </p>
              <p className="font-display text-3xl sm:text-4xl text-[#F2E9DC]">
                {item.name}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Held finale CTA */}
        <motion.div
          style={{ opacity: ctaOpacity, y: ctaY }}
          className="relative z-10 max-w-2xl text-center will-change-transform"
        >
          <p className="font-mono text-xs tracking-[0.24em] text-[#8A8174] uppercase">
            FINALE — ROLL CREDITS
          </p>

          <h2
            id="credits-heading"
            className="mt-5 font-display text-5xl sm:text-7xl md:text-8xl tracking-tight text-[#F2E9DC]"
          >
            {CTA_WORDS.map((word, idx) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block mx-1.5"
              >
                {word === "something." ? (
                  <span className="italic text-[#E2552D]">{word}</span>
                ) : (
                  word
                )}
              </motion.span>
            ))}
          </h2>

          <p className="mt-5 text-sm text-[#C9A66B]">
            Available {SITE.window} · Remote internships &amp; junior roles
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            <Magnetic radius={80}>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-3 bg-[#E2552D] px-7 py-3.5 font-mono text-xs font-medium tracking-[0.2em] text-[#0B0A09] uppercase transition-opacity hover:opacity-90"
              >
                <span>Email Robin</span>
                <span aria-hidden="true">→</span>
              </a>
            </Magnetic>

            <a
              href={SITE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs tracking-[0.18em] text-[#C9A66B] uppercase border-b border-[#C9A66B]/40 pb-1 hover:border-[#E2552D] hover:text-[#F2E9DC]"
            >
              Resume PDF ↗
            </a>
          </div>

          <div className="mt-14 flex flex-col items-center">
            <motion.svg
              aria-hidden="true"
              width="28"
              height="36"
              viewBox="0 0 28 36"
              fill="none"
              className="text-[#8A8174] will-change-transform"
              style={{ transformOrigin: "bottom" }}
              animate={{ rotate: [-1.5, 1.5] }}
              transition={{
                repeat: Infinity,
                repeatType: "mirror",
                duration: 4,
                ease: "easeInOut",
              }}
            >
              <path
                d="M14 35V7M14 21H9C7.3 21 6 19.7 6 18V12M14 16H19C20.7 16 22 14.7 22 13V9"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </motion.svg>
            <div
              aria-hidden="true"
              className="h-px w-full max-w-sm bg-gradient-to-r from-transparent via-[#E2552D]/60 to-transparent"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
