"use client";

import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
  useInView,
} from "framer-motion";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useAppReducedMotion } from "@/lib/reduced-motion";
import "./Cast.css";

const PRODUCTIONS = {
  nk: "NoteKoi",
  gu: "GearUp",
  fe: "FECPC",
  pe: "ProEdge",
  ll: "LedgerLens",
  cp: "CP",
} as const;

type HubId = keyof typeof PRODUCTIONS;
type Coord = readonly [number, number];

const W = 1100;
const H = 780;

const HUB_POS: Record<HubId, Coord> = {
  nk: [270, 260],
  gu: [830, 260],
  fe: [550, 610],
  pe: [830, 460],
  ll: [955, 620],
  cp: [120, 610],
};

const CORE: HubId[] = ["nk", "gu", "fe", "pe"];

const SKILLS: [string, HubId[], Coord][] = [
  ["TypeScript", CORE, [550, 270]],
  ["JavaScript", CORE, [460, 345]],
  ["Next.js", CORE, [645, 345]],
  ["React", CORE, [495, 440]],
  ["Git", CORE, [610, 440]],
  ["PostgreSQL", ["nk", "fe"], [330, 405]],
  ["REST APIs", ["nk", "fe"], [300, 495]],
  ["Postman", ["nk", "fe"], [380, 575]],
  ["JWT & RBAC", ["nk", "gu"], [550, 145]],
  ["Tailwind", ["gu", "fe", "pe"], [765, 455]],
  ["Node.js", ["nk"], [270, 75]],
  ["Express", ["nk", "pe"], [120, 120]],
  ["Prisma", ["nk"], [75, 235]],
  ["Redis", ["nk"], [90, 355]],
  ["Docker Compose", ["nk", "fe"], [170, 455]],
  ["TanStack Query", ["gu", "pe"], [830, 75]],
  ["Stripe", ["gu", "pe"], [990, 140]],
  ["Vercel", ["gu"], [1010, 300]],
  ["NestJS", ["fe"], [550, 720]],
  ["Kotlin", ["nk", "ll"], [890, 690]],
  ["Java", ["ll", "pe"], [1030, 690]],
  ["C++", ["cp"], [120, 720]],
  ["Python", [], [720, 700]],
  ["MongoDB", [], [380, 700]],
];

const EASE = [0.16, 1, 0.3, 1] as const;
const countFor = (id: HubId) =>
  SKILLS.filter(([, hubs]) => hubs.includes(id)).length;

function subscribeCompactViewport(cb: () => void) {
  const mql = window.matchMedia("(max-width: 767px)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function getCompactViewportSnapshot() {
  return window.matchMedia("(max-width: 767px)").matches;
}

type Selection = { type: "hub"; id: HubId } | { type: "skill"; id: string };

export function Cast() {
  const fieldRef = useRef<HTMLDivElement>(null);
  const inView = useInView(fieldRef, { amount: 0.15 });
  const entered = useInView(fieldRef, { amount: 0.15, once: true });
  const reduce = useAppReducedMotion();

  const initialCompact = useSyncExternalStore(
    subscribeCompactViewport,
    getCompactViewportSnapshot,
    () => false
  );
  const [observedCompact, setObservedCompact] = useState<boolean | null>(null);
  const compact = observedCompact ?? initialCompact;
  const [listView, setListView] = useState(false);
  const [pinned, setPinned] = useState<Selection | null>(null);
  const [hovered, setHovered] = useState<Selection | null>(null);
  const [mobileHub, setMobileHub] = useState<HubId>("nk");

  useEffect(() => {
    const parent = fieldRef.current?.parentElement;
    if (!parent) return;
    const observer = new ResizeObserver(([entry]) => {
      setObservedCompact(entry.contentRect.width < 740);
    });
    observer.observe(parent);
    return () => observer.disconnect();
  }, []);

  const active: Selection | null =
    hovered ??
    pinned ??
    (compact && !listView ? { type: "hub", id: mobileHub } : null);

  const compactSkills = SKILLS.filter(([, hubs]) => hubs.includes(mobileHub));
  const viewW = compact ? 360 : W;
  const viewH = compact
    ? 190 + Math.max(0, Math.ceil(compactSkills.length / 2) - 1) * 66
    : H;

  const nodes: [string, HubId[], Coord][] = compact
    ? compactSkills.map(([name, hubs], idx) => [
        name,
        hubs,
        [idx % 2 ? 270 : 90, 130 + Math.floor(idx / 2) * 66] as const,
      ])
    : SKILLS;

  const hubs: [HubId, Coord][] = compact
    ? [[mobileHub, [180, 40]]]
    : (Object.keys(PRODUCTIONS) as HubId[]).map((id) => [id, HUB_POS[id]]);

  const hubMap = new Map<HubId, Coord>(hubs);

  const isNodeOn = (name: string, nodeHubs: HubId[]) =>
    !active ||
    (active.type === "hub"
      ? nodeHubs.includes(active.id)
      : active.id === name);

  const isHubOn = (id: HubId) =>
    !active ||
    (active.type === "hub"
      ? active.id === id
      : Boolean(SKILLS.find(([n]) => n === active.id)?.[1].includes(id)));

  const isEdgeLit = (name: string, id: HubId) =>
    Boolean(
      active && (active.type === "hub" ? active.id === id : active.id === name)
    );

  const activeSkill =
    active?.type === "skill"
      ? SKILLS.find(([n]) => n === active.id)
      : undefined;

  const calloutTitle = active
    ? active.type === "hub"
      ? PRODUCTIONS[active.id]
      : active.id
    : "The full cast";

  const calloutMeta = active
    ? active.type === "hub"
      ? `${countFor(active.id)} ${countFor(active.id) === 1 ? "skill" : "skills"}`
      : activeSkill?.[1].length
        ? activeSkill[1].map((id) => PRODUCTIONS[id]).join(" · ")
        : "Familiar, not yet in production"
    : `${SKILLS.length} skills · ${Object.keys(PRODUCTIONS).length} productions`;

  const interactiveProps = (item: Selection) => ({
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.pointerType === "mouse") setHovered(item);
    },
    onPointerLeave: () => setHovered(null),
    onFocus: (e: React.FocusEvent) => {
      if (e.currentTarget.matches(":focus-visible")) setHovered(item);
    },
    onBlur: () => setHovered(null),
    onClick: () => {
      const isAlreadyPinned =
        pinned?.type === item.type && pinned.id === item.id;
      setPinned(isAlreadyPinned ? null : item);
    },
    "aria-pressed": pinned?.type === item.type && pinned.id === item.id,
  });

  const posStyle = ([x, y]: Coord) => ({
    left: `${(x / viewW) * 100}%`,
    top: `${(y / viewH) * 100}%`,
  });

  const enterOffset = ([x, y]: Coord) => ({
    opacity: 0,
    x: reduce ? 0 : (viewW / 2 - x) * 0.35,
    y: reduce ? 0 : (viewH / 2 - y) * 0.35,
    scale: 0.4,
  });

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <section
          className="cg"
          aria-label="The cast constellation"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setPinned(null);
              setHovered(null);
            }
          }}
        >
          <div className="cg-top">
            <div aria-live="polite" className="cg-call">
              <AnimatePresence mode="popLayout" initial={false}>
                <m.div
                  key={calloutTitle}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.16 }}
                >
                  <strong>{calloutTitle}</strong>
                  <span>{calloutMeta}</span>
                </m.div>
              </AnimatePresence>
            </div>

            <div className="cg-toggle" role="group" aria-label="View">
              <button
                type="button"
                aria-pressed={!listView}
                onClick={() => setListView(false)}
              >
                Graph
              </button>
              <button
                type="button"
                aria-pressed={listView}
                onClick={() => setListView(true)}
              >
                List
              </button>
            </div>
          </div>

          {compact && !listView && (
            <div className="cg-chips" role="group" aria-label="Production">
              {(Object.keys(PRODUCTIONS) as HubId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={mobileHub === id}
                  onClick={() => {
                    setMobileHub(id);
                    setPinned(null);
                  }}
                >
                  {PRODUCTIONS[id]}
                </button>
              ))}
            </div>
          )}

          <div
            ref={fieldRef}
            className="cg-field"
            style={
              listView
                ? { display: "none" }
                : { aspectRatio: `${viewW} / ${viewH}` }
            }
          >
            <svg viewBox={`0 0 ${viewW} ${viewH}`} aria-hidden="true">
              {nodes.flatMap(([name, nodeHubs, pos]) =>
                nodeHubs
                  .filter((id) => hubMap.has(id))
                  .map((id) => {
                    const hubPos = hubMap.get(id)!;
                    const lit = isEdgeLit(name, id);
                    return (
                      <g key={`${compact ? "m" : "d"}-${name}-${id}`}>
                        <m.line
                          x1={hubPos[0]}
                          y1={hubPos[1]}
                          x2={pos[0]}
                          y2={pos[1]}
                          stroke={lit ? "#ff7a3d" : "#8a5a40"}
                          strokeWidth={lit ? 2 : 1}
                          initial={{ opacity: 0 }}
                          animate={{
                            opacity: entered
                              ? lit
                                ? 0.95
                                : active
                                  ? 0.08
                                  : 0.32
                              : 0,
                          }}
                          transition={{ duration: 0.35 }}
                        />
                        {lit && inView && !reduce && (
                          <m.circle
                            r="3.5"
                            fill="#ffd2a6"
                            cx={hubPos[0]}
                            cy={hubPos[1]}
                            initial={{ x: 0, y: 0, opacity: 0 }}
                            animate={{
                              x: [0, pos[0] - hubPos[0]],
                              y: [0, pos[1] - hubPos[1]],
                              opacity: [0, 1, 1, 0],
                            }}
                            transition={{
                              duration: 1.5,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          />
                        )}
                      </g>
                    );
                  })
              )}
            </svg>

            {hubs.map(([id, pos], idx) => (
              <div key={id} className="cg-at" style={posStyle(pos)}>
                <m.button
                  type="button"
                  className="cg-hub"
                  data-on={isHubOn(id)}
                  aria-label={`${PRODUCTIONS[id]}, ${countFor(id)} ${
                    countFor(id) === 1 ? "skill" : "skills"
                  }`}
                  {...interactiveProps({ type: "hub", id })}
                  initial={enterOffset(pos)}
                  animate={
                    entered ? { opacity: 1, x: 0, y: 0, scale: 1 } : undefined
                  }
                  transition={{ duration: 0.9, ease: EASE, delay: idx * 0.08 }}
                  whileHover={reduce ? undefined : { scale: 1.07 }}
                >
                  <b>{PRODUCTIONS[id]}</b>
                  <small>{countFor(id)}</small>
                </m.button>
              </div>
            ))}

            {nodes.map(([name, nodeHubs, pos], idx) => (
              <div
                key={`${compact ? "m" : "d"}-${name}`}
                className="cg-at"
                style={posStyle(pos)}
              >
                <m.button
                  type="button"
                  className="cg-node"
                  data-on={isNodeOn(name, nodeHubs)}
                  data-n={nodeHubs.length}
                  aria-label={`${name}: ${
                    nodeHubs.length
                      ? nodeHubs.map((id) => PRODUCTIONS[id]).join(", ")
                      : "not yet in production"
                  }`}
                  {...interactiveProps({ type: "skill", id: name })}
                  initial={enterOffset(pos)}
                  animate={
                    entered ? { opacity: 1, x: 0, y: 0, scale: 1 } : undefined
                  }
                  transition={{
                    type: "spring",
                    stiffness: 110,
                    damping: 15,
                    delay: 0.25 + idx * 0.03,
                  }}
                  whileHover={reduce ? undefined : { scale: 1.14 }}
                  whileTap={reduce ? undefined : { scale: 0.95 }}
                >
                  <i aria-hidden="true" />
                  <span>{name}</span>
                </m.button>
              </div>
            ))}
          </div>

          {listView && (
            <ul className="cg-list">
              {SKILLS.map(([name, nodeHubs]) => (
                <li key={name}>
                  <b>{name}</b>
                  <span>
                    {nodeHubs.length
                      ? nodeHubs.map((id) => PRODUCTIONS[id]).join(" · ")
                      : "Not yet in production"}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {compact && !listView && (
            <p className="cg-extra">
              Not shipped yet:{" "}
              {SKILLS.filter(([, h]) => !h.length)
                .map(([n]) => n)
                .join(", ")}
            </p>
          )}

          <p className="cg-legend">
            {([3, 2, 1, 0] as const).map((n) => (
              <span key={n}>
                <i data-n={n} aria-hidden="true" />
                {n
                  ? `${n} ${n === 1 ? "production" : "productions"}`
                  : "not shipped yet"}
              </span>
            ))}
          </p>
        </section>
      </MotionConfig>
    </LazyMotion>
  );
}
