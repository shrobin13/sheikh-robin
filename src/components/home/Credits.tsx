"use client";

import { motion } from "framer-motion";
import { Magnetic } from "@/components/motion/Magnetic";
import { useAppReducedMotion } from "@/lib/reduced-motion";
import { SITE } from "@/lib/site-data";

const WORDS = ["LET'S", "BUILD", "SOMETHING"];

export function Credits() {
  const reducedMotion = useAppReducedMotion();

  return (
    <section
      aria-labelledby="credits-heading"
      className="relative mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32"
    >
      <div className="border-t border-[#8A8174]/25 pt-16 text-center">
        <p className="font-mono text-xs tracking-[0.26em] text-[#8A8174] uppercase">
          FINALE — ROLL CREDITS
        </p>

        <h2
          id="credits-heading"
          className="mt-6 font-display text-5xl sm:text-7xl md:text-8xl tracking-tight text-[#F2E9DC]"
        >
          {WORDS.map((word, idx) => (
            <span key={word} className="inline-block overflow-hidden mx-2">
              <motion.span
                className="inline-block will-change-transform"
                initial={reducedMotion ? false : { y: "105%", opacity: 0.01 }}
                whileInView={{ y: "0%", opacity: 1 }}
                viewport={{ once: true, margin: "-15%" }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.85,
                        delay: idx * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
              >
                {word === "SOMETHING" ? (
                  <span className="italic text-[#E2552D]">{word}</span>
                ) : (
                  word
                )}
              </motion.span>
            </span>
          ))}
        </h2>

        <p className="mx-auto mt-5 max-w-xl truncate text-sm text-[#8A8174]">
          Remote internships &amp; junior roles · {SITE.window}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          <Magnetic radius={80}>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-3 bg-[#E2552D] px-7 py-3.5 font-mono text-xs font-medium tracking-[0.2em] text-[#0B0A09] uppercase transition-opacity hover:opacity-90"
            >
              <span>Get In Touch</span>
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

        {/* Horizon line + subtle swaying cactus glyph */}
        <div className="mt-20 flex flex-col items-center">
          <motion.svg
            aria-hidden="true"
            width="28"
            height="36"
            viewBox="0 0 28 36"
            fill="none"
            className="text-[#8A8174] origin-bottom will-change-transform"
            animate={
              reducedMotion
                ? undefined
                : { rotate: [-2.5, 2.5, -2.5] }
            }
            transition={
              reducedMotion
                ? undefined
                : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
            }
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
            className="h-px w-full max-w-md bg-gradient-to-r from-transparent via-[#E2552D]/60 to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
