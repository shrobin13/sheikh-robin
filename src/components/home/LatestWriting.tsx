"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
  useInView,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import type { PostMeta } from "@/lib/content";
import { useAppReducedMotion } from "@/lib/reduced-motion";

type ArtKind = "dp" | "jwt" | "rbac";

const EASE = [0.16, 1, 0.3, 1] as const;

const cardVariants: Variants = {
  hidden: { opacity: 0.15, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE },
  },
};

function resolveArtKind(post: PostMeta): ArtKind {
  const slug = post.slug.toLowerCase();
  if (slug.includes("dp") || slug.includes("dynamic")) return "dp";
  if (slug.includes("jwt") || slug.includes("refresh")) return "jwt";
  if (slug.includes("rbac") || slug.includes("role")) return "rbac";
  const tags = post.tags.join(" ").toLowerCase();
  if (tags.includes("jwt") || tags.includes("redis")) return "jwt";
  if (tags.includes("rbac") || tags.includes("postgresql")) return "rbac";
  return "dp";
}

function NoteArt({ kind, play }: { kind: ArtKind; play: boolean }) {
  const loop = (delay: number, duration = 3.6) => ({
    duration,
    delay,
    repeat: play ? Infinity : 0,
  });

  const labelProps = {
    fill: "#e8cfae",
    fontSize: 11,
    letterSpacing: 1.5,
    textAnchor: "middle" as const,
  };

  const box = (x: number, y: number, w: number, text: string) => (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height="34"
        fill="#140c08"
        stroke="#8a4524"
      />
      <text x={x + w / 2} y={y + 21} {...labelProps}>
        {text}
      </text>
    </g>
  );

  return (
    <svg viewBox="0 0 320 146" aria-hidden="true">
      {kind === "dp" && (
        <>
          {Array.from({ length: 28 }, (_, idx) => {
            const col = idx % 7;
            const row = Math.floor(idx / 7);
            return (
              <g key={idx}>
                <rect
                  x={51 + col * 32}
                  y={12 + row * 28}
                  width="26"
                  height="22"
                  fill="none"
                  stroke="#5a3320"
                />
                <m.rect
                  x={51 + col * 32}
                  y={12 + row * 28}
                  width="26"
                  height="22"
                  fill="#ff7a3d"
                  initial={false}
                  animate={{
                    opacity: play ? [0.08, 0.85, 0.08] : (col + row) / 14,
                  }}
                  transition={loop((col + row) * 0.22)}
                />
              </g>
            );
          })}
          <text x="160" y="140" {...labelProps}>
            STATE BEFORE LOOPS
          </text>
        </>
      )}

      {kind === "jwt" && (
        <>
          <path d="M92 55H114M206 55H228" stroke="#8a4524" />
          {box(8, 38, 84, "ACCESS")}
          {box(114, 38, 92, "REFRESH")}
          {box(228, 38, 84, "REDIS")}
          <m.circle
            cx="50"
            cy="96"
            r="6"
            fill="#ffb46b"
            initial={false}
            animate={
              play
                ? { x: [0, 110, 220, 220], opacity: [1, 1, 1, 0] }
                : { x: 220, opacity: 1 }
            }
            transition={loop(0)}
          />
          <m.path
            d="M258 84l24 24M282 84l-24 24"
            stroke="#ff7a3d"
            strokeWidth="3"
            initial={false}
            animate={{ opacity: play ? [0, 0, 1, 0] : 1 }}
            transition={loop(0)}
          />
          <text x="160" y="140" {...labelProps}>
            REVOCABLE SESSIONS
          </text>
        </>
      )}

      {kind === "rbac" && (
        <>
          {Array.from({ length: 6 }, (_, idx) => (
            <g key={idx}>
              <path d={`M38 ${14 + idx * 21}L118 66`} stroke="#5a3320" />
              <m.circle
                cx="38"
                cy={14 + idx * 21}
                r="6"
                fill="#ffb46b"
                initial={false}
                animate={{ opacity: play ? [0.3, 1, 0.3] : 1 }}
                transition={loop(idx * 0.45, 2.7)}
              />
            </g>
          ))}
          <path d="M194 66H220" stroke="#8a4524" />
          {box(118, 49, 76, "GUARD")}
          {box(220, 49, 92, "OWNED")}
          <text x="200" y="140" {...labelProps}>
            6 ROLES · SCOPED
          </text>
        </>
      )}
    </svg>
  );
}

function NoteCard({
  post,
  index,
  total,
}: {
  post: PostMeta;
  index: number;
  total: number;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const inView = useInView(cardRef, { amount: 0.3 });
  const reduce = useAppReducedMotion();
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "center center"],
  });
  const frameScale = useTransform(scrollYProgress, [0, 1], [0.84, 1]);
  const artKind = resolveArtKind(post);

  return (
    <m.article
      ref={cardRef}
      className="fn-card"
      variants={cardVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      whileHover={reduce ? undefined : { y: -8, transition: { duration: 0.25 } }}
    >
      <div className="fn-frame">
        <m.div style={{ scale: reduce ? 1 : frameScale }}>
          <NoteArt kind={artKind} play={inView && !reduce} />
        </m.div>
        <span className="fn-num">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </span>
      </div>

      <div className="fn-body">
        <div className="fn-meta">
          <time dateTime={post.date}>{post.date}</time>
          <span>
            {post.draft && <b>DRAFT</b>}
            {post.readingTime}
          </span>
        </div>

        <h3>{post.title}</h3>
        <p>{post.summary}</p>

        <ul>
          {post.tags.map((tag) => (
            <li key={tag}>#{tag}</li>
          ))}
        </ul>

        <Link
          href={`/writing/${post.slug}`}
          className="fn-read"
          aria-label={`Read note: ${post.title}`}
        >
          READ NOTE →
        </Link>
      </div>
    </m.article>
  );
}

export function LatestWriting({ posts }: { posts: PostMeta[] }) {
  const featured = posts.slice(0, 3);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <section
          aria-label="Field notes"
          className="fn-section mx-auto max-w-7xl px-6 pb-24 md:px-10 md:pb-32"
        >
          <style>{CSS}</style>

          <div className="flex items-center justify-end border-t border-[#f3eadc]/15 pt-4 pb-5">
            <Link
              href="/writing"
              className="font-mono text-xs tracking-[0.18em] text-[#e8b872] uppercase transition-colors hover:text-[#ff7a3d]"
            >
              All Writing ({posts.length}) →
            </Link>
          </div>

          <div className="fn-grid">
            {featured.map((post, idx) => (
              <NoteCard
                key={post.slug}
                post={post}
                index={idx}
                total={featured.length}
              />
            ))}
          </div>
        </section>
      </MotionConfig>
    </LazyMotion>
  );
}

const CSS = `
.fn-section{font-family:var(--font-jetbrains-mono),'JetBrains Mono',ui-monospace,monospace;--serif:var(--font-instrument-serif),'Instrument Serif',Georgia,serif}
.fn-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:20px}
.fn-card{position:relative;display:flex;flex-direction:column;background:rgba(15,12,10,0.78);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid #3a2c22;transition:border-color 0.25s ease}
.fn-card:hover,.fn-card:focus-within{border-color:#ff7a3d}
.fn-frame{position:relative;overflow:hidden;aspect-ratio:2.2/1.35;display:flex;align-items:center;background:#000;border-block:8px dotted #3a332c;padding:12px}
.fn-frame>div{width:100%}.fn-frame svg{display:block;width:100%;height:auto;font-family:inherit}
.fn-num{position:absolute;left:12px;top:8px;font-size:11px;letter-spacing:.2em;color:#e8b872}
.fn-body{flex:1;display:flex;flex-direction:column;gap:16px;padding:22px}
.fn-meta{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#a89e90}
.fn-meta b{font-weight:500;color:#ff9d66;border:1px solid #8a4524;padding:3px 7px;margin-right:8px}
.fn-card h3{font:400 32px/1.08 var(--serif);color:#f3eadc;text-wrap:balance;transition:color 0.25s ease}
.fn-card:hover h3,.fn-card:focus-within h3{color:#ffb46b}
.fn-body p{font:14px/1.65 var(--font-inter),Inter,system-ui,sans-serif;color:#c5baab}
.fn-body ul{list-style:none;display:flex;flex-wrap:wrap;gap:6px 12px;margin-top:auto;padding-top:16px;border-top:1px solid #2c2621;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#e8b872}
.fn-read{display:inline-flex;align-items:center;min-height:44px;font-size:12px;letter-spacing:.2em;color:#f3eadc;text-decoration:none}
a.fn-read::after{content:"";position:absolute;inset:0}
.fn-card a:focus-visible{outline:2px solid #ff8a4c;outline-offset:3px}
`;
