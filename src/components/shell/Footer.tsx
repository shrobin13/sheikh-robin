"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { getLenis } from "@/lib/lenis";
import { useAppReducedMotion } from "@/lib/reduced-motion";
import { NAV_ITEMS, SITE } from "@/lib/site-data";

const EMAIL = SITE.email ? `mailto:${SITE.email}` : "";
const RESUME = SITE.resumeUrl;
const INDEX: [string, string, boolean][] = [
  ...NAV_ITEMS.map((item): [string, string, boolean] => [
    item.label,
    item.href,
    false,
  ]),
  ["Resume ↗", RESUME, true],
];
const CHANNELS: [string, string, boolean][] = [
  ["Email", EMAIL, false],
  ["GitHub", SITE.github, true],
  ["LinkedIn", SITE.linkedin, true],
  ["Codeforces", SITE.codeforces, true],
  ["LeetCode", SITE.leetcode, true],
  ["RSS", "/rss.xml", false],
];

const EASE = [0.16, 1, 0.3, 1] as const;
const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const rise: Variants = {
  hidden: { opacity: 0.15, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};
const pad = (n: number) => String(n).padStart(2, "0");

/* Window: 17:00–02:00 UTC+6, which is 11:00–20:00 UTC. */
function useDhaka() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const update = () => setNow(new Date());
    const init = requestAnimationFrame(update);
    const t = setInterval(update, 1000);
    return () => {
      cancelAnimationFrame(init);
      clearInterval(t);
    };
  }, []);
  if (!now) return { clock: "--:--", state: "Checking window", open: false };
  const utc = now.getUTCHours() * 60 + now.getUTCMinutes();
  const open = utc >= 660 && utc < 1200;
  const left = open ? 1200 - utc : (660 - utc + 1440) % 1440;
  const local = (utc + 360) % 1440;
  return {
    clock: `${pad(Math.floor(local / 60))}:${pad(local % 60)}`,
    state: `${open ? "In window · closes" : "Off hours · opens"} in ${Math.floor(left / 60)}h ${pad(left % 60)}m`,
    open,
  };
}

const MotionLink = m.create(Link);

function Item({
  label,
  href,
  external,
  className,
}: {
  label: string;
  href: string;
  external?: boolean;
  className?: string;
}) {
  if (!href) {
    return (
      <m.li variants={rise}>
        <span className={`${className ?? ""} end-pending`}>
          {label}
          <small>link pending</small>
        </span>
      </m.li>
    );
  }

  const isInternal = href.startsWith("/") && !external;

  return (
    <m.li variants={rise}>
      {isInternal ? (
        <MotionLink
          className={className}
          href={href}
          whileHover={{ x: 8 }}
          whileFocus={{ x: 8 }}
        >
          {label}
        </MotionLink>
      ) : (
        <m.a
          className={className}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          whileHover={{ x: 8 }}
          whileFocus={{ x: 8 }}
        >
          {label}
        </m.a>
      )}
    </m.li>
  );
}

export function Footer() {
  const root = useRef<HTMLElement>(null);
  const reduce = useAppReducedMotion();
  const dhaka = useDhaka();
  const { scrollYProgress } = useScroll({
    target: root,
    offset: ["start end", "end end"],
  });
  const auraOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.15, 0.7, 1]);
  const auraY = useTransform(scrollYProgress, [0, 1], [90, 0]);
  const auraScale = useTransform(scrollYProgress, [0, 1], [0.85, 1.06]);

  const reveal = {
    initial: "hidden",
    whileInView: "show",
    viewport: { once: true, amount: 0.2 },
    variants: list,
  } as const;

  const handleBackToTop = () => {
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { immediate: reduce });
      return;
    }
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <footer ref={root} className="end relative z-10">
          <style>{CSS}</style>

          {/* Smooth atmospheric dissolve from global Background into deep end-credits noir */}
          <div className="end-veil" aria-hidden="true" />

          {/* Scroll-synced warm horizon glow that harmonizes with Background.tsx */}
          <div className="end-sky" aria-hidden="true">
            <m.div
              className="end-aura"
              style={
                reduce
                  ? { opacity: 0.85 }
                  : { opacity: auraOpacity, y: auraY, scale: auraScale }
              }
            />
          </div>

          <div className="end-wrap">
            <dl className="end-facts">
              <div>
                <dt>Location</dt>
                <dd>{SITE.location.replace(" (UTC+6)", " · UTC+6")}</dd>
              </div>
              <div>
                <dt>Working window</dt>
                <dd>
                  5:00 PM–2:00 AM UTC+6<small>11:00–20:00 UTC</small>
                </dd>
              </div>
              <div>
                <dt>My time now</dt>
                <dd className="end-num">
                  {dhaka.clock}
                  <small className={dhaka.open ? "end-open" : undefined}>
                    {dhaka.state}
                  </small>
                </dd>
              </div>
            </dl>

            <div className="end-credits">
              <m.div className="end-who" {...reveal}>
                <m.p variants={rise} className="end-kicker">
                  WRITTEN AND ENGINEERED BY
                </m.p>
                <m.p variants={rise} className="end-name">
                  {SITE.name}
                </m.p>
                <m.p variants={rise} className="end-role">
                  {SITE.role}
                </m.p>
              </m.div>
              <nav aria-label="Site index">
                <h3>SCENES</h3>
                <m.ul {...reveal}>
                  {INDEX.map(([l, h, ext]) => (
                    <Item key={l} label={l} href={h} external={ext} />
                  ))}
                </m.ul>
              </nav>
              <nav aria-label="Channels">
                <h3>CHANNELS</h3>
                <m.ul {...reveal}>
                  {CHANNELS.map(([l, h, ext]) => (
                    <Item key={l} label={l} href={h} external={ext} />
                  ))}
                </m.ul>
              </nav>
            </div>

            <div className="end-base">
              <span>
                © 2026 {SITE.brand} · PRESS <kbd>⌘K</kbd> FOR PALETTE
              </span>
              <m.button
                type="button"
                whileHover={{ y: -3 }}
                onClick={handleBackToTop}
              >
                BACK TO TOP ↑
              </m.button>
            </div>
          </div>
        </footer>
      </MotionConfig>
    </LazyMotion>
  );
}

export default Footer;

const CSS = `
.end{position:relative;overflow:clip;background:transparent;color:#f3eadc;font-family:var(--font-jetbrains-mono),'JetBrains Mono',ui-monospace,monospace;--serif:var(--font-instrument-serif),'Instrument Serif',Georgia,serif;--pad:clamp(20px,6vw,96px)}
.end *{box-sizing:border-box;margin:0;padding:0}
.end-veil{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,transparent 0%,rgba(8,7,6,0.2) 18%,rgba(8,7,6,0.58) 48%,rgba(8,7,6,0.88) 78%,rgba(8,7,6,0.96) 100%)}
.end-sky{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.end-aura{position:absolute;right:4%;bottom:-220px;width:540px;height:540px;border-radius:50%;background:radial-gradient(circle,rgba(255,180,107,0.2) 0%,rgba(232,98,44,0.12) 34%,rgba(168,58,20,0.05) 58%,transparent 72%);filter:blur(8px)}
html[data-mono='true'] .end-aura{filter:grayscale(1) blur(8px)}
.end-wrap{position:relative;z-index:1;max-width:1180px;margin:0 auto!important;padding:56px var(--pad) 32px!important;display:flex;flex-direction:column;gap:48px}
.end-kicker{font-size:12px;letter-spacing:.32em;color:#e8b872}
.end li>span.end-pending{color:#a89e90;flex-wrap:wrap;column-gap:4px}.end-pending small{font-size:10px;letter-spacing:.08em;text-transform:none;margin-left:8px!important;opacity:.85}
.end-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:1px;background:rgba(58,44,34,0.7);border:1px solid rgba(58,44,34,0.8);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.end-facts>div{background:rgba(13,10,8,0.74);padding:20px!important;display:flex;flex-direction:column;gap:10px}
.end dt,.end h3{font-size:11px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;color:#e8b872}
.end dd{font:400 26px/1.2 var(--serif)}.end dd small{display:block;margin-top:6px!important;font:12px/1.5 var(--font-jetbrains-mono),'JetBrains Mono',ui-monospace,monospace;color:#b9ad9d}
.end-num{font-variant-numeric:tabular-nums}.end dd small.end-open{color:#ff9d66}
.end-credits{display:grid;grid-template-columns:2fr 1fr 1fr;gap:40px;padding-top:40px!important;border-top:1px solid rgba(58,44,34,0.75)}
.end-who{display:flex;flex-direction:column;gap:14px}
.end-name{font:400 clamp(36px,4.4vw,60px)/1.05 var(--serif)}.end-role{font:italic 24px/1.2 var(--serif);color:#e8b872}
.end ul{list-style:none;margin-top:12px!important}
.end li a,.end li>span{display:inline-flex;align-items:center;min-height:44px;font-size:13px;letter-spacing:.2em;text-transform:uppercase;color:#d5cabb;text-decoration:none}
.end li a:hover{color:#ffb46b}
.end-base{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;padding-top:24px!important;border-top:1px solid rgba(58,44,34,0.75);font-size:12px;letter-spacing:.2em;color:#a89e90}
.end kbd{font:inherit;border:1px solid #5a4c40;padding:2px 7px!important}
.end-base button{min-height:44px;font:inherit;letter-spacing:inherit;color:#f3eadc;background:none;border:0;cursor:pointer}
.end a:focus-visible,.end button:focus-visible{outline:2px solid #ff8a4c;outline-offset:4px}
@media (min-width:640px){.end-base{padding-right:11rem!important}}
@media (max-width:760px){.end-credits{grid-template-columns:1fr 1fr}.end-who{grid-column:1/-1}.end-aura{right:-260px;bottom:-300px}}
`;
