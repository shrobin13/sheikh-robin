"use client";

import { m } from "framer-motion";
import { DustStormCanvas } from "@/components/effects/DustStormCanvas";
import { SKILLS } from "@/data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

export function SkillsSection() {
  return (
    <m.section
      id="stack"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="bg-denim-texture relative overflow-hidden rounded-xl border-2 border-[#172333] p-8 text-[#F4EAD5] shadow-[6px_6px_0px_#B84A32]"
    >
      <DustStormCanvas />

      <div className="relative rounded-lg border border-dashed border-[#D99B43]/60 bg-[#1B2A3D]/45 p-6 sm:p-8">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="font-western-serif text-xs font-bold uppercase tracking-[0.2em] text-[#D99B43]">
              Saddlebag &amp; Gear
            </span>
            <h2 className="font-western-display mt-1 text-2xl text-[#FAF2E1] sm:text-3xl">
              Technical Skills
            </h2>
          </div>
          <p className="font-western-serif text-xs text-[#D3DCE6]">
            TypeScript / Node.js backend · Relational DBs · Modern React
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((group, index) => (
            <m.div
              key={group.group}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.07, ease: EASE }}
              className="rounded-lg border border-[#D99B43]/30 bg-[#1B2A3D]/85 p-5"
            >
              <h3 className="font-western-serif border-b border-dashed border-[#D99B43]/40 pb-2 text-xs font-bold uppercase tracking-widest text-[#D99B43]">
                {group.group}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#EFE3C8]">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#B84A32]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </m.div>
          ))}
        </div>
      </div>
    </m.section>
  );
}
