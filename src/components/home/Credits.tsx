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
        data-scene="FINALE"
        aria-labelledby="credits-heading"
        className="mx-auto max-w-7xl px-6 py-20 md:px-10 text-center"
      >
        <div className="space-y-4 border-t border-[#A89F92]/25 pt-14">
          <p className="font-mono text-xs tracking-[0.22em] text-[#A89F92] uppercase">
            FINALE — CREDITS
          </p>
          <p className="text-sm text-[#e8b872]">
            Written, built and deployed by Sheikh Robin · Backend · Frontend ·
            Android
          </p>
          <h2
            id="credits-heading"
            className="font-display text-5xl sm:text-7xl tracking-tight text-[#f3eadc]"
          >
            Let&apos;s build <span className="italic text-[#ff7a3d]">something.</span>
          </h2>
          <p className="text-sm text-[#A89F92]">
            Available {SITE.window} · Remote internships &amp; junior roles
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <a
              href={`mailto:${SITE.email}`}
              className="group relative inline-flex items-center gap-2.5 overflow-hidden border border-[#ff7a3d] bg-[#ff7a3d] px-7 py-3.5 font-mono text-xs font-semibold tracking-[0.2em] text-[#0B0A09] uppercase transition-opacity hover:opacity-95"
            >
              <span>Email Robin</span>
              <span aria-hidden="true">→</span>
            </a>
            <a
              href={SITE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#8A8174]/45 bg-[#0B0A09]/60 px-6 py-3.5 font-mono text-xs font-medium tracking-[0.18em] text-[#f3eadc] uppercase hover:border-[#ff7a3d]"
            >
              <span>Resume PDF</span>
              <span aria-hidden="true" className="text-[#e8b872]">
                ↗
              </span>
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      data-scene="FINALE"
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
              <p className="font-mono text-xs tracking-[0.22em] text-[#A89F92] uppercase">
                {item.role}
              </p>
              <p className="font-display text-3xl sm:text-4xl text-[#f3eadc]">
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
          <p className="font-mono text-xs tracking-[0.24em] text-[#A89F92] uppercase">
            FINALE — ROLL CREDITS
          </p>

          <h2
            id="credits-heading"
            className="mt-5 font-display text-5xl sm:text-7xl md:text-8xl tracking-tight text-[#f3eadc]"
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
                  <span className="italic text-[#ff7a3d]">{word}</span>
                ) : (
                  word
                )}
              </motion.span>
            ))}
          </h2>

          <p className="mt-5 text-sm text-[#e8b872]">
            Available {SITE.window} · Remote internships &amp; junior roles
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Magnetic radius={80}>
              <a
                href={`mailto:${SITE.email}`}
                className="group relative inline-flex items-center gap-3 overflow-hidden border border-[#ff7a3d] bg-[#ff7a3d] px-7 py-3.5 font-mono text-xs font-semibold tracking-[0.2em] text-[#0B0A09] uppercase transition-opacity duration-200 hover:opacity-95"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#f3eadc]/25 to-transparent opacity-0 transition-[transform,opacity] duration-500 ease-out group-hover:translate-x-full group-hover:opacity-100 motion-reduce:hidden"
                />
                <span className="relative">Email Robin</span>
                <span
                  aria-hidden="true"
                  className="relative inline-block transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                >
                  →
                </span>
              </a>
            </Magnetic>

            <Magnetic radius={80}>
              <a
                href={SITE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 border border-[#8A8174]/45 bg-[#0B0A09]/60 px-6 py-3.5 font-mono text-xs font-medium tracking-[0.18em] text-[#f3eadc] uppercase backdrop-blur-sm transition-[border-color,background-color] duration-200 hover:border-[#ff7a3d] hover:bg-[#ff7a3d]/10"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 bg-[#ff7a3d] transition-transform duration-200 group-hover:scale-125 motion-reduce:transition-none"
                />
                <span>Resume PDF</span>
                <span
                  aria-hidden="true"
                  className="inline-block text-[#e8b872] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff7a3d] motion-reduce:transition-none"
                >
                  ↗
                </span>
              </a>
            </Magnetic>
          </div>

          <div className="mt-14 flex flex-col items-center">
            <motion.svg
              aria-hidden="true"
              width="28"
              height="36"
              viewBox="0 0 28 36"
              fill="none"
              className="text-[#A89F92] will-change-transform"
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
              className="h-px w-full max-w-sm bg-gradient-to-r from-transparent via-[#ff7a3d]/60 to-transparent"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
