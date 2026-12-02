"use client";

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useAnimationFrame,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { useRef, useState } from "react";
import "./Cast.css";

const PROJECTS = {
  notekoi: "NoteKoi",
  gearup: "GearUp",
  fecpc: "FECPC",
  ledger: "LedgerLens",
  cp: "CP",
} as const;

type ProjectKey = keyof typeof PROJECTS;

const THREE_PROD: ProjectKey[] = ["notekoi", "gearup", "fecpc"];
const NOTE_FECPC: ProjectKey[] = ["notekoi", "fecpc"];
const NOTE_GEAR: ProjectKey[] = ["notekoi", "gearup"];

const TIERS: {
  title: string;
  note: string;
  size: string;
  skills: [string, ProjectKey[]][];
}[] = [
  {
    title: "STARRING",
    note: "In 3 productions",
    size: "clamp(30px, 3.4vw, 46px)",
    skills: [
      ["TypeScript", THREE_PROD],
      ["JavaScript", THREE_PROD],
      ["Next.js", THREE_PROD],
      ["React", THREE_PROD],
      ["Git", THREE_PROD],
    ],
  },
  {
    title: "CO-STARRING",
    note: "In 2 productions",
    size: "clamp(24px, 2.5vw, 34px)",
    skills: [
      ["PostgreSQL", NOTE_FECPC],
      ["REST APIs", NOTE_FECPC],
      ["JWT & RBAC", NOTE_GEAR],
      ["Tailwind", ["gearup", "fecpc"]],
      ["Postman", NOTE_FECPC],
    ],
  },
  {
    title: "SUPPORTING",
    note: "In 1 production",
    size: "clamp(20px, 1.9vw, 26px)",
    skills: [
      ["Node.js", ["notekoi"]],
      ["Express", ["notekoi"]],
      ["NestJS", ["fecpc"]],
      ["Prisma", ["notekoi"]],
      ["Redis", ["notekoi"]],
      ["Docker Compose", ["notekoi"]],
      ["TanStack Query", ["gearup"]],
      ["Stripe", ["gearup"]],
      ["Vercel", ["gearup"]],
      ["Kotlin", ["ledger"]],
      ["Java", ["ledger"]],
      ["C++", ["cp"]],
    ],
  },
  {
    title: "SPECIAL APPEARANCE",
    note: "Familiar, not yet in production",
    size: "clamp(20px, 1.9vw, 26px)",
    skills: [
      ["Python", []],
      ["MongoDB", []],
    ],
  },
];

const ALL_SKILLS = TIERS.flatMap((tier) => tier.skills);
const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

function CastTimecode({ active }: { active: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const elapsedRef = useRef(0);
  const reduce = useReducedMotion();

  useAnimationFrame((_, delta) => {
    if (!active || reduce || !ref.current) return;
    elapsedRef.current += delta;
    const totalFrames = Math.floor((elapsedRef.current / 1000) * 24);
    const totalSeconds = Math.floor(totalFrames / 24);
    const pad = (n: number) => String(n).padStart(2, "0");
    ref.current.textContent = `TC 00:${pad(Math.floor(totalSeconds / 60) % 60)}:${pad(
      totalSeconds % 60
    )}:${pad(totalFrames % 24)}`;
  });

  return (
    <span ref={ref} aria-hidden="true" className="cast-tc">
      TC 00:00:00:00
    </span>
  );
}

export function Cast() {
  const [selectedProd, setSelectedProd] = useState<"all" | ProjectKey>("all");
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const sectionInView = useInView(sectionRef, { amount: 0.1 });

  const activeSkillEntry = ALL_SKILLS.find(([name]) => name === selectedSkill);
  const statusText = activeSkillEntry
    ? `${activeSkillEntry[0]} · ${
        activeSkillEntry[1].length
          ? "appears in " +
            activeSkillEntry[1].map((key) => PROJECTS[key]).join(", ")
          : "not yet in production"
      }`
    : selectedProd === "all"
      ? "Pick a production or a skill"
      : `Now showing · the cast of ${PROJECTS[selectedProd]}`;

  const reelKeys: ("all" | ProjectKey)[] = [
    "all",
    ...(Object.keys(PROJECTS) as ProjectKey[]),
  ];

  let litIndex = 0;

  return (
    <MotionConfig reducedMotion="user">
      <section ref={sectionRef} className="cast" aria-label="The cast">
        <div className="cast-inner">
          {/* Scene 02/03/05-style top hairline bar */}
          <div className="flex items-center justify-between gap-4 border-t border-[#F2E9DC]/15 pt-4 pb-5 font-mono text-xs tracking-[0.18em] text-[#A89F92] uppercase">
            <CastTimecode active={sectionInView} />
            <span className="text-[#C9A66B]">
              In order of screen time ({ALL_SKILLS.length})
            </span>
          </div>

          <nav className="cast-nav" aria-label="Filter cast by production">
            <motion.div
              className="cast-strip"
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              {reelKeys.map((key) => {
                const isSelected = !activeSkillEntry && selectedProd === key;
                const isSkillMatch =
                  isSelected ||
                  (!!activeSkillEntry &&
                    key !== "all" &&
                    activeSkillEntry[1].includes(key));
                const count =
                  key === "all"
                    ? ALL_SKILLS.length
                    : ALL_SKILLS.filter(([, projs]) => projs.includes(key))
                        .length;

                return (
                  <motion.button
                    key={key}
                    type="button"
                    className="cast-reel"
                    variants={itemVariants}
                    aria-pressed={isSelected}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      setSelectedProd(key);
                      setSelectedSkill(null);
                    }}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="cast-frame"
                        className="cast-frame"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 34,
                        }}
                      />
                    )}
                    {isSkillMatch && !isSelected && (
                      <motion.span
                        className="cast-frame"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      />
                    )}
                    <span className="cast-reelname">
                      {key === "all" ? "Full cast" : PROJECTS[key]}
                    </span>
                    <span className="cast-reelmeta">
                      {count} {count === 1 ? "SKILL" : "SKILLS"}
                    </span>
                  </motion.button>
                );
              })}
            </motion.div>

            <div className="cast-status">
              <div aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={statusText}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {statusText}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          </nav>

          <div className="cast-tiers">
            {TIERS.map((tier) => (
              <motion.div
                key={tier.title}
                className="cast-tier"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.25 }}
                variants={containerVariants}
              >
                <motion.span
                  className="cast-rule"
                  aria-hidden="true"
                  variants={{
                    hidden: { scaleX: 0 },
                    show: {
                      scaleX: 1,
                      transition: { duration: 1.0, ease: EASE },
                    },
                  }}
                />
                <motion.div className="cast-role" variants={itemVariants}>
                  <h3>{tier.title}</h3>
                  <p>{tier.note}</p>
                </motion.div>

                <div className="cast-names">
                  {tier.skills.map(([name, projs]) => {
                    const isSkillSelected = selectedSkill === name;
                    const isProdMatch =
                      selectedProd !== "all" && projs.includes(selectedProd);
                    const isDimmed =
                      (selectedProd !== "all" && !isProdMatch) ||
                      (!!selectedSkill && !isSkillSelected);
                    const isLit = isSkillSelected || isProdMatch;
                    const delay = isProdMatch ? litIndex++ * 0.04 : 0;
                    const creditLabel = projs.length
                      ? projs.map((p) => PROJECTS[p]).join(" · ")
                      : "No production yet";

                    return (
                      <motion.div key={name} variants={itemVariants}>
                        <motion.button
                          type="button"
                          className="cast-skill"
                          data-dim={isDimmed}
                          data-lit={isLit}
                          aria-pressed={isSkillSelected}
                          aria-label={`${name}: ${creditLabel}`}
                          animate={{
                            y: isLit ? -3 : 0,
                            scale: isDimmed ? 0.95 : 1,
                          }}
                          whileHover={{ y: -5, transition: { duration: 0.2 } }}
                          whileTap={{ scale: 0.95 }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 22,
                            delay,
                          }}
                          onClick={() => {
                            setSelectedSkill(isSkillSelected ? null : name);
                            setSelectedProd("all");
                          }}
                        >
                          <span
                            className="cast-name"
                            style={{ fontSize: tier.size }}
                          >
                            {name}
                          </span>
                          <motion.span
                            className="cast-line"
                            initial={false}
                            animate={{ scaleX: isLit ? 1 : 0 }}
                            transition={{ duration: 0.45, ease: EASE, delay }}
                          />
                          <span className="cast-credit">{creditLabel}</span>
                        </motion.button>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
