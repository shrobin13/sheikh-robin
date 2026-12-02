"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useAppReducedMotion } from "@/lib/reduced-motion";

type ProductionId = 1 | 2 | 3 | 4 | 5;

const PRODUCTIONS: Record<ProductionId, string> = {
  1: "NoteKoi",
  2: "GearUp",
  3: "FECPC",
  4: "LedgerLens",
  5: "CP",
};

interface SkillEntry {
  name: string;
  productions: ProductionId[];
}

interface CastTier {
  key: "star" | "co" | "sup" | "fam";
  title: string;
  description: string;
  skills: SkillEntry[];
}

const CAST_TIERS: CastTier[] = [
  {
    key: "star",
    title: "Starring",
    description: "Used in 3 or more",
    skills: [
      { name: "TypeScript", productions: [1, 2, 3] },
      { name: "JavaScript", productions: [1, 2, 3] },
      { name: "Next.js", productions: [1, 2, 3] },
      { name: "React", productions: [1, 2, 3] },
      { name: "Git", productions: [1, 2, 3] },
    ],
  },
  {
    key: "co",
    title: "Co-starring",
    description: "Used in 2",
    skills: [
      { name: "PostgreSQL", productions: [1, 3] },
      { name: "REST APIs", productions: [1, 3] },
      { name: "JWT and RBAC", productions: [1, 2] },
      { name: "Tailwind", productions: [2, 3] },
      { name: "Postman", productions: [1, 3] },
    ],
  },
  {
    key: "sup",
    title: "Supporting",
    description: "Used in 1",
    skills: [
      { name: "Node.js", productions: [1] },
      { name: "Express", productions: [1] },
      { name: "NestJS", productions: [3] },
      { name: "Prisma", productions: [1] },
      { name: "Redis", productions: [1] },
      { name: "Docker Compose", productions: [1] },
      { name: "TanStack Query", productions: [2] },
      { name: "Stripe", productions: [2] },
      { name: "Vercel", productions: [2] },
      { name: "Kotlin", productions: [4] },
      { name: "Java", productions: [4] },
      { name: "C++", productions: [5] },
    ],
  },
  {
    key: "fam",
    title: "Special appearance",
    description: "Familiar, no production yet",
    skills: [
      { name: "Python", productions: [] },
      { name: "MongoDB", productions: [] },
    ],
  },
];

const EASE_NOIR: [number, number, number, number] = [0.22, 1, 0.36, 1];

function formatTag(id: ProductionId): string {
  return id === 5 ? "CP" : `0${id}`;
}

function SkillCount({
  count,
  active,
  reducedMotion,
}: {
  count: number;
  active: boolean;
  reducedMotion: boolean;
}) {
  const [display, setDisplay] = useState(count);

  useEffect(() => {
    if (reducedMotion || !active) return;

    const duration = 900;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(count * eased));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(count);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [count, active, reducedMotion]);

  const value = reducedMotion || !active ? count : display;
  return (
    <span className="font-mono text-xs text-[#8A8174] min-w-[3ch] text-right">
      ×{value}
    </span>
  );
}

function TierSection({
  tier,
  focusProductions,
  rowHovered,
  onRowHover,
  reducedMotion,
}: {
  tier: CastTier;
  focusProductions: ProductionId[] | null;
  rowHovered: ProductionId[] | null;
  onRowHover: (prods: ProductionId[] | null) => void;
  reducedMotion: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  const nameSizeClass =
    tier.key === "star"
      ? "text-[clamp(2.125rem,5vw,3.5rem)]"
      : tier.key === "co"
        ? "text-[clamp(1.625rem,3.4vw,2.375rem)]"
        : tier.key === "sup"
          ? "text-2xl"
          : "text-[22px] text-[#8A8174]";

  return (
    <section
      ref={ref}
      className="relative grid grid-cols-1 gap-x-10 gap-y-3 py-8 md:grid-cols-[200px_1fr] md:py-9"
    >
      {/* Top 1px hairline that draws across on view */}
      <motion.div
        aria-hidden="true"
        initial={reducedMotion ? false : { scaleX: 0 }}
        animate={reducedMotion || inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1.1, ease: EASE_NOIR }}
        className="absolute top-0 left-0 right-0 h-px origin-left bg-[#F2E9DC]/15"
      />

      <motion.h3
        initial={reducedMotion ? false : { opacity: 0, x: -14 }}
        animate={
          reducedMotion || inView
            ? { opacity: 1, x: 0 }
            : { opacity: 0, x: -14 }
        }
        transition={{ duration: 0.9, ease: EASE_NOIR }}
        className="font-mono text-xs tracking-[0.14em] text-[#C9A66B] uppercase md:sticky md:top-20 md:self-start mt-1.5"
      >
        {tier.title}
        <small className="mt-1.5 block font-normal text-xs tracking-[0.04em] text-[#8A8174] normal-case">
          {tier.description}
        </small>
      </motion.h3>

      <ul className="m-0 list-none p-0">
        {tier.skills.map((skill, idx) => {
          const isMatched = focusProductions
            ? skill.productions.some((p) => focusProductions.includes(p))
            : false;
          const isDimmed = Boolean(focusProductions) && !isMatched;

          return (
            <motion.li
              key={skill.name}
              tabIndex={0}
              onMouseEnter={() => onRowHover(skill.productions)}
              onMouseLeave={() => onRowHover(null)}
              onFocus={() => onRowHover(skill.productions)}
              onBlur={() => onRowHover(null)}
              whileHover={reducedMotion ? undefined : { x: 12 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              style={{ opacity: isDimmed ? 0.22 : 1 }}
              className="group flex flex-wrap md:flex-nowrap items-baseline gap-x-3.5 gap-y-1 py-2 cursor-pointer transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-[#C9A66B]"
            >
              <motion.span
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                animate={
                  reducedMotion || inView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 20 }
                }
                transition={{
                  duration: 0.85,
                  delay: reducedMotion ? 0 : 0.1 + idx * 0.05,
                  ease: EASE_NOIR,
                }}
                className={`font-display leading-[1.1] tracking-[-0.01em] transition-colors group-hover:text-[#E2552D] ${nameSizeClass} ${
                  isMatched ? "text-[#E2552D]" : "text-[#F2E9DC]"
                }`}
              >
                {skill.name}
              </motion.span>

              <motion.span
                aria-hidden="true"
                initial={reducedMotion ? false : { opacity: 0, scaleX: 0 }}
                animate={
                  reducedMotion || inView
                    ? { opacity: 1, scaleX: 1 }
                    : { opacity: 0, scaleX: 0 }
                }
                transition={{
                  duration: 0.9,
                  delay: reducedMotion ? 0 : 0.22 + idx * 0.05,
                  ease: EASE_NOIR,
                }}
                className="hidden md:block relative -top-1 min-w-4 flex-1 origin-left border-b border-dotted border-[#F2E9DC]/30"
              />

              <span className="flex w-full md:w-auto flex-wrap justify-start md:justify-end gap-2 font-mono text-xs text-[#8A8174]">
                {skill.productions.length === 0 ? (
                  <span className="text-[11px] text-[#E2552D]/80">
                    TODO: add project
                  </span>
                ) : (
                  skill.productions.map((id) => {
                    const tagHit =
                      (focusProductions && focusProductions.includes(id)) ||
                      (rowHovered && rowHovered.includes(id));

                    return (
                      <span
                        key={id}
                        className={`transition-colors duration-300 ${
                          tagHit ? "text-[#E2552D]" : "text-[#8A8174]"
                        }`}
                      >
                        {formatTag(id)} {PRODUCTIONS[id]}
                      </span>
                    );
                  })
                )}
              </span>

              {skill.productions.length > 0 && (
                <span className="ml-auto md:ml-0">
                  <SkillCount
                    count={skill.productions.length}
                    active={inView}
                    reducedMotion={reducedMotion}
                  />
                </span>
              )}
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}

export function Cast() {
  const reducedMotion = useAppReducedMotion();
  const [selectedProd, setSelectedProd] = useState<ProductionId | null>(null);
  const [hoveredProds, setHoveredProds] = useState<ProductionId[] | null>(null);
  const [hoverFromChip, setHoverFromChip] = useState(false);

  const focusProductions =
    hoverFromChip && hoveredProds
      ? hoveredProds
      : selectedProd
        ? [selectedProd]
        : null;
  const rowHovered = !hoverFromChip ? hoveredProds : null;

  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0.3 });

  return (
    <section
      aria-labelledby="cast-heading"
      className="mx-auto max-w-6xl px-6 py-20 md:px-10"
    >
      <div ref={headingRef} className="border-t border-[#8A8174]/25 pt-8">
        <p className="font-mono text-xs tracking-[0.2em] text-[#C9A66B] uppercase">
          Scene 04 · The Cast
        </p>

        <h2
          id="cast-heading"
          className="mt-3 overflow-hidden pb-1 font-display text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-[-0.02em] text-[#F2E9DC]"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={reducedMotion ? false : { y: "110%" }}
            animate={reducedMotion || headingInView ? { y: "0%" } : { y: "110%" }}
            transition={{ duration: 1.0, ease: EASE_NOIR }}
          >
            The Cast
          </motion.span>
        </h2>

        <p className="mt-3 max-w-lg text-base text-[#8A8174]">
          Every skill listed here shipped in a real project. Pick a production to
          see who appeared in it.
        </p>
      </div>

      {/* Filter chips */}
      <div
        role="group"
        aria-label="Filter skills by project"
        className="mt-9 mb-10 flex flex-wrap gap-2.5 border-b border-[#F2E9DC]/15 pb-7"
      >
        {([1, 2, 3, 4, 5] as ProductionId[]).map((id, idx) => {
          const isSelected = selectedProd === id;
          const isChipDimmed =
            Boolean(rowHovered) &&
            !rowHovered?.includes(id) &&
            selectedProd !== id;

          return (
            <motion.button
              key={id}
              type="button"
              aria-pressed={isSelected}
              onClick={() =>
                setSelectedProd((prev) => (prev === id ? null : id))
              }
              onMouseEnter={() => {
                setHoverFromChip(true);
                setHoveredProds([id]);
              }}
              onMouseLeave={() => {
                setHoverFromChip(false);
                setHoveredProds(null);
              }}
              initial={reducedMotion ? false : { y: 16, scale: 0.92 }}
              animate={
                reducedMotion || headingInView
                  ? { y: 0, scale: 1 }
                  : { y: 16, scale: 0.92 }
              }
              transition={{
                duration: 0.7,
                delay: reducedMotion ? 0 : 0.15 + idx * 0.06,
                ease: EASE_NOIR,
              }}
              whileTap={reducedMotion ? undefined : { scale: 0.94 }}
              style={{ opacity: isChipDimmed ? 0.35 : 1 }}
              className={`rounded-full border px-4 py-2 font-mono text-xs transition-colors duration-300 cursor-pointer ${
                isSelected
                  ? "border-[#E2552D] bg-[#E2552D]/15 text-[#F2E9DC]"
                  : "border-[#F2E9DC]/15 text-[#F2E9DC] hover:border-[#E2552D] hover:bg-[#E2552D]/10"
              }`}
            >
              <b className="mr-2 font-medium text-[#C9A66B]">{formatTag(id)}</b>
              {PRODUCTIONS[id]}
            </motion.button>
          );
        })}
      </div>

      {/* Billing Tiers */}
      <div>
        {CAST_TIERS.map((tier) => (
          <TierSection
            key={tier.key}
            tier={tier}
            focusProductions={focusProductions}
            rowHovered={rowHovered}
            onRowHover={(prods) => {
              setHoverFromChip(false);
              setHoveredProds(prods);
            }}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-[#8A8174]">
        <span>×3 means used in three productions</span>
        <span>Billing order follows real usage</span>
      </div>
    </section>
  );
}
