"use client";

import { motion } from "framer-motion";
import { useAppReducedMotion } from "@/lib/reduced-motion";
import { SKILL_CAST } from "@/lib/site-data";

export function Cast() {
  const reducedMotion = useAppReducedMotion();

  return (
    <section
      aria-labelledby="cast-heading"
      className="mx-auto max-w-6xl px-6 py-20 md:px-10"
    >
      <div className="border-t border-[#8A8174]/25 pt-8">
        <p className="font-mono text-xs tracking-[0.24em] text-[#8A8174] uppercase">
          SCENE 04 — CAST &amp; CREW
        </p>
        <h2
          id="cast-heading"
          className="mt-2 font-display text-4xl md:text-5xl tracking-tight text-[#F2E9DC]"
        >
          Skills by Production
        </h2>
      </div>

      <div className="mt-12 space-y-12">
        {SKILL_CAST.map((group) => (
          <div
            key={group.category}
            className="grid grid-cols-1 gap-6 border-t border-[#8A8174]/15 pt-6 md:grid-cols-12"
          >
            <h3 className="font-mono text-xs tracking-[0.2em] text-[#C9A66B] uppercase md:col-span-3">
              {group.category}
            </h3>

            <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3 md:col-span-9">
              {group.items.map((item, idx) => (
                <motion.div
                  key={item.name}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.7,
                          delay: idx * 0.04,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                  className="flex items-baseline justify-between gap-3 border-b border-[#8A8174]/15 pb-2.5"
                >
                  <span className="text-sm font-medium text-[#F2E9DC]">
                    {item.name}
                  </span>
                  <span
                    className={`font-mono text-[11px] text-right ${
                      item.isTodo ? "text-[#E2552D]" : "text-[#8A8174]"
                    }`}
                  >
                    {item.projects.join(" · ")}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
