"use client";

import {
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { getLenis } from "@/lib/lenis";
import { useAppReducedMotion } from "@/lib/reduced-motion";
import { SITE } from "@/lib/site-data";

const EASE = [0.16, 1, 0.3, 1] as const;

const bodyVariants: Variants = {
  off: {},
  on: { transition: { staggerChildren: 0.08, delayChildren: 0.35 } },
};

const riseVariants: Variants = {
  off: { opacity: 0, y: 20 },
  on: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

const wordVariants: Variants = {
  off: { y: "105%" },
  on: { y: "0%", transition: { duration: 0.85, ease: EASE } },
};

const pad = (n: number) => String(n).padStart(2, "0");

function useDhaka() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const update = () => setNow(new Date());
    const raf = requestAnimationFrame(update);
    const t = setInterval(update, 1000);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(t);
    };
  }, []);

  if (!now) {
    return {
      clock: "--:--",
      open: false,
      line: "Available UTC+6",
    };
  }

  const utc = now.getUTCHours() * 60 + now.getUTCMinutes();
  const open = utc >= 660 && utc < 1200; // 17:00–02:00 UTC+6 = 11:00–20:00 UTC
  const local = (utc + 360) % 1440;
  const clock = `${pad(Math.floor(local / 60))}:${pad(local % 60)}`;

  return {
    clock,
    open,
    line: open ? "Online now" : "Back at 17:00 UTC+6",
  };
}

interface RobinPayload {
  projects: number;
  problemsSolved: number;
  timezone: string;
  status: string;
}

const FALLBACK_ROBIN: RobinPayload = {
  projects: 4,
  problemsSolved: 190,
  timezone: "UTC+6",
  status: "open to remote internships",
};

type EndpointKey = "robin" | "stack" | "availability";

function HeroTerminal({ live, ready }: { live: boolean; ready: boolean }) {
  const dhaka = useDhaka();
  const reduce = useAppReducedMotion();
  const [tab, setTab] = useState<EndpointKey>("robin");
  const [seq, setSeq] = useState(0);
  const [shownLines, setShownLines] = useState(0);
  const [robinData, setRobinData] = useState<RobinPayload>(FALLBACK_ROBIN);

  useEffect(() => {
    if (tab !== "robin") return;
    let active = true;
    fetch("/api/robin")
      .then((res) => (res.ok ? res.json() : FALLBACK_ROBIN))
      .then((json: RobinPayload) => {
        if (active && typeof json.projects === "number") {
          setRobinData(json);
        }
      })
      .catch(() => {
        // fallback already set
      });
    return () => {
      active = false;
    };
  }, [tab, seq]);

  const endpoints: Record<EndpointKey, [string, string | number | boolean][]> =
    {
      robin: [
        ["projects", robinData.projects],
        ["problemsSolved", robinData.problemsSolved],
        ["timezone", robinData.timezone],
        ["status", robinData.status],
      ],
      stack: [
        ["language", "TypeScript"],
        ["web", "Next.js + React"],
        ["api", "Express, NestJS"],
        ["data", "PostgreSQL, Redis"],
      ],
      availability: [
        ["localTime", dhaka.clock],
        ["window", "17:00–02:00 UTC+6"],
        ["utc", "11:00–20:00"],
        ["online", dhaka.open],
      ],
    };

  const rows = endpoints[tab];
  const effectiveShown = reduce ? 99 : shownLines;

  useEffect(() => {
    if (reduce || !ready) return;
    const timer = setInterval(() => {
      setShownLines((n) => {
        if (n >= rows.length) {
          clearInterval(timer);
          return 99;
        }
        return n + 1;
      });
    }, 170);
    return () => {
      clearInterval(timer);
    };
  }, [tab, seq, reduce, ready, rows.length]);

  return (
    <div
      className="hx-term"
      aria-label={`Developer API response from /api/${tab}`}
    >
      <div className="hx-tabs" role="group" aria-label="API endpoint">
        {(Object.keys(endpoints) as EndpointKey[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={tab === key}
            onClick={() => {
              setTab(key);
              setSeq((s) => s + 1);
              setShownLines(0);
            }}
          >
            {tab === key && (
              <m.i layoutId="hx-tab" aria-hidden="true" />
            )}
            /{key}
          </button>
        ))}
      </div>

      <div className="hx-req">
        <span>
          <b>GET</b> /api/{tab}
        </span>
        <span className="hx-status">
          {effectiveShown >= 99 ? "200 OK" : "SENDING"}
        </span>
      </div>

      <pre aria-live="off">
        {"{\n"}
        {rows.map(([k, v], idx) => (
          <m.span
            key={`${tab}-${seq}-${k}`}
            initial={reduce ? false : { opacity: 0, x: -8 }}
            animate={{
              opacity: idx < effectiveShown ? 1 : 0,
              x: idx < effectiveShown ? 0 : -8,
            }}
          >
            {"  "}
            <em>{`"${k}"`}</em>:{" "}
            {typeof v === "number" || typeof v === "boolean"
              ? String(v)
              : `"${v}"`}
            {idx < rows.length - 1 ? "," : ""}
            {"\n"}
          </m.span>
        ))}
        {"}"}
        {live && !reduce && (
          <m.u
            aria-hidden="true"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        )}
      </pre>

      <button
        type="button"
        className="hx-send"
        onClick={() => {
          setSeq((s) => s + 1);
          setShownLines(0);
        }}
      >
        SEND AGAIN ↻
      </button>
    </div>
  );
}

function ActionButton({
  href,
  label,
  solid,
  external,
}: {
  href: string;
  label: string;
  solid?: boolean;
  external?: boolean;
}) {
  const cls = `hx-cta ${solid ? "hx-solid" : ""}`;
  if (!href) {
    return (
      <span className={`${cls} hx-pending`}>
        {label}
        <small>link pending</small>
      </span>
    );
  }
  return (
    <m.a
      className={cls}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.96 }}
    >
      {label}
    </m.a>
  );
}

const HEADLINE_LINES = [
  ["I", "build", "backends"],
  ["that", "hold up,", "and"],
  ["interfaces", "that", "feel", "effortless."],
];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const inView = useInView(heroRef);
  const reduce = useAppReducedMotion();
  const dhaka = useDhaka();
  const [preloaderDone, setPreloaderDone] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("noir_preloader_seen") === "1") {
        const raf = requestAnimationFrame(() => setPreloaderDone(true));
        return () => cancelAnimationFrame(raf);
      }
    } catch {
      const raf = requestAnimationFrame(() => setPreloaderDone(true));
      return () => cancelAnimationFrame(raf);
    }

    const onDone = () => setPreloaderDone(true);
    window.addEventListener("noir:preloader-done", onDone, { once: true });
    const fallback = window.setTimeout(onDone, 2500);
    return () => {
      window.removeEventListener("noir:preloader-done", onDone);
      window.clearTimeout(fallback);
    };
  }, []);

  const ready = reduce || preloaderDone;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 26 });
  const bodyScale = useTransform(smooth, [0, 1], [1, 1.12]);
  const bodyOpacity = useTransform(smooth, [0, 0.75], [1, 0.15]);

  const handleScrollNext = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("work");
    if (!target) return;
    e.preventDefault();
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(target, { offset: -64, immediate: reduce });
      return;
    }
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="hx">
          <style>{CSS}</style>

          <section
            ref={heroRef}
            data-scene="SCENE 01"
            className="hx-hero"
            aria-labelledby="hx-title"
          >
            {!reduce && (
              <>
                <m.div
                  className="hx-shutter hx-shuttertop"
                  aria-hidden="true"
                  initial={{ y: "0%" }}
                  animate={ready ? { y: "-101%" } : { y: "0%" }}
                  transition={{ duration: 1.05, ease: EASE, delay: 0.08 }}
                />
                <m.div
                  className="hx-shutter hx-shutterbot"
                  aria-hidden="true"
                  initial={{ y: "0%" }}
                  animate={ready ? { y: "101%" } : { y: "0%" }}
                  transition={{ duration: 1.05, ease: EASE, delay: 0.08 }}
                />
              </>
            )}

            <m.div
              className="hx-body"
              style={
                reduce ? undefined : { scale: bodyScale, opacity: bodyOpacity }
              }
              initial={reduce ? false : "off"}
              animate={ready ? "on" : "off"}
              variants={bodyVariants}
            >
              <m.p variants={riseVariants} className="hx-kicker">
                SCENE 01 · INTRO
              </m.p>

              <h1 id="hx-title" aria-label={SITE.headline}>
                {HEADLINE_LINES.map((words, lineIdx) => (
                  <span key={lineIdx} className="hx-line" aria-hidden="true">
                    {words.map((word, wordIdx) => (
                      <span key={`${lineIdx}-${wordIdx}`} className="hx-mask">
                        <m.span variants={wordVariants}>
                          {word === "hold up," ? (
                            <>
                                <em>
                                  hold up
                                  <m.i
                                    initial={reduce ? false : { scaleX: 0 }}
                                    animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
                                    transition={{
                                      delay: 1.4,
                                      duration: 0.9,
                                      ease: EASE,
                                    }}
                                  />
                                </em>
                              ,
                            </>
                          ) : (
                            word
                          )}
                        </m.span>
                      </span>
                    ))}
                  </span>
                ))}
              </h1>

              <div className="hx-split">
                <m.div variants={riseVariants} className="hx-who">
                  <p className="hx-name">{SITE.name.toUpperCase()}</p>
                  <p className="hx-role">{SITE.role}</p>
                  <p className="hx-avail">
                    <i data-open={dhaka.open} aria-hidden="true" />
                    {dhaka.line}
                    <span>
                      Dhaka {dhaka.clock} (UTC+6)
                    </span>
                  </p>

                  <div className="hx-ctas">
                    <ActionButton
                      solid
                      external
                      href={SITE.resumeUrl}
                      label="OPEN RESUME ↗"
                    />
                    <ActionButton
                      href={SITE.email ? `mailto:${SITE.email}` : ""}
                      label="EMAIL ROBIN →"
                    />
                  </div>

                  <ul className="hx-mini">
                    <li>
                      <b>4</b>projects
                    </li>
                    <li>
                      <b>190+</b>problems solved
                    </li>
                    <li>
                      <b>UTC+6</b>17:00–02:00
                    </li>
                  </ul>
                </m.div>

                <m.div variants={riseVariants} className="hx-termwrap">
                  <HeroTerminal live={inView} ready={ready} />
                </m.div>
              </div>
            </m.div>

            <div className="hx-foot">
              <dl>
                <div>
                  <dt>PRODUCTIONS</dt>
                  <dd>
                    4 <span>projects</span>
                  </dd>
                </div>
                <div>
                  <dt>ALGORITHMS</dt>
                  <dd>
                    190+ <span>problems solved</span>
                  </dd>
                </div>
                <div>
                  <dt>WORKING WINDOW</dt>
                  <dd>
                    17:00–02:00 <span>UTC+6</span>
                  </dd>
                </div>
              </dl>

              <a
                className="hx-next"
                href="#work"
                onClick={handleScrollNext}
              >
                <span>NEXT · SELECTED REELS</span>
                <m.b
                  aria-hidden="true"
                  animate={inView && !reduce ? { y: [0, 7, 0] } : { y: 0 }}
                  transition={{
                    duration: 1.6,
                    repeat: inView && !reduce ? Infinity : 0,
                  }}
                >
                  ↓
                </m.b>
              </a>
            </div>
          </section>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

const CSS = `
.hx{color:#f3eadc;font-family:var(--font-jetbrains-mono),'JetBrains Mono',ui-monospace,monospace;--serif:var(--font-instrument-serif),'Instrument Serif',Georgia,serif;--wide:80rem}
.hx *{box-sizing:border-box;margin:0;padding:0}
.hx a{color:inherit;text-decoration:none}.hx button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.hx a:focus-visible,.hx button:focus-visible{outline:2px solid #ff8a4c;outline-offset:3px}
.hx-hero{position:relative;overflow:hidden;min-height:calc(100svh - 64px);display:flex;flex-direction:column;background:transparent}
.hx .hx-shutter{position:absolute;left:0;right:0;height:50%;background:#080706;z-index:20;pointer-events:none}.hx-shuttertop{top:0;border-bottom:1px solid #ff7a3d}.hx-shutterbot{bottom:0}
.hx .hx-body{position:relative;flex:1;width:100%;max-width:var(--wide);margin:0 auto!important;padding:clamp(32px,6vh,72px) 24px 28px!important;display:flex;flex-direction:column;justify-content:center;transform-origin:30% 40%}
@media (min-width:768px){.hx .hx-body{padding-inline:40px!important}}
.hx-kicker{font-size:11px;letter-spacing:.34em;color:#e8b872;margin-bottom:2vh!important}
.hx h1{font:400 clamp(42px,min(7.2vw,10svh),104px)/1 var(--serif);letter-spacing:-.012em}
.hx-line{display:flex;flex-wrap:wrap;column-gap:.22em}.hx-mask{display:inline-block;overflow:hidden;padding:0 .06em .1em 0!important;margin-bottom:-.06em!important}.hx-mask>span{display:inline-block}
.hx h1 em{position:relative;display:inline-block;color:#ffb46b}.hx h1 em i{position:absolute;left:0;right:0;bottom:.04em;height:3px;background:#ff7a3d;transform-origin:left}
.hx-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,460px);gap:40px;align-items:center;margin-top:3.2vh!important;padding-top:3.2vh!important;border-top:1px solid rgba(242,233,220,0.16)}
.hx-who{display:flex;flex-direction:column;align-items:flex-start;gap:12px}
.hx-name{font-size:13px;letter-spacing:.24em}.hx-role{font:italic 26px/1.2 var(--serif);color:#e8b872}
.hx-avail{display:flex;flex-wrap:wrap;align-items:center;gap:10px;font-size:12px}.hx-avail span{color:#b9ad9d}
.hx-avail i{width:9px;height:9px;border-radius:50%;background:#e8b872}.hx-avail i[data-open=true]{background:#ff7a3d;box-shadow:0 0 12px #ff7a3d}
.hx-ctas{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px!important}
.hx .hx-cta{display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:0 22px!important;font-size:12px;letter-spacing:.16em;border:1px solid #6e4a34;background:rgba(15,10,8,0.78);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.hx .hx-cta.hx-solid{background:#ff7a3d;border-color:#ff7a3d;color:#140a05}.hx .hx-cta.hx-pending{border-style:dashed}.hx-cta small{font-size:9px;letter-spacing:.04em}
.hx .hx-mini{display:none;list-style:none}
.hx-term{background:rgba(10,7,5,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid #4a3326;box-shadow:0 24px 70px rgba(0,0,0,.55)}
.hx-tabs{display:flex;flex-wrap:wrap;border-bottom:1px solid #2c2018}
.hx .hx-tabs button{position:relative;min-height:40px;padding:0 14px!important;font-size:11px;color:#b9ad9d}.hx .hx-tabs button[aria-pressed=true]{color:#ffb46b}
.hx .hx-tabs i{position:absolute;left:0;right:0;bottom:-1px;height:2px;background:#ff7a3d}
.hx-req{display:flex;justify-content:space-between;gap:12px;padding:12px 16px 0!important;font-size:11px;color:#b9ad9d}.hx-req b{color:#ff7a3d;font-weight:500}.hx-status{color:#e8b872}
.hx pre{font:12px/1.75 var(--font-jetbrains-mono),'JetBrains Mono',ui-monospace,monospace;min-height:150px;padding:10px 16px 4px!important;white-space:pre-wrap;overflow-wrap:anywhere}
.hx pre span{display:block}.hx pre em{font-style:normal;color:#e8b872}.hx pre u{display:inline-block;width:7px;height:14px;margin-left:4px!important;background:#ff7a3d;vertical-align:middle;text-decoration:none}
.hx .hx-send{display:block;width:100%;min-height:40px;font-size:11px;letter-spacing:.18em;color:#ffb46b;border-top:1px solid #2c2018}
.hx-foot{position:relative;background:rgba(8,7,6,0.82);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-top:1px solid #6e351c}
.hx-foot dl{max-width:var(--wide);margin:0 auto!important;padding:0 24px!important;display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
@media (min-width:768px){.hx-foot dl{padding-inline:40px!important}}
.hx-foot dl>div{padding:16px 20px!important;border-left:1px solid #2c2018}.hx-foot dl>div:first-child{border:0;padding-left:0!important}
.hx dt{font-size:10px;letter-spacing:.26em;color:#e8b872;margin-bottom:6px!important}.hx dd{font:400 30px/1.1 var(--serif)}.hx dd span{font:11px var(--font-jetbrains-mono),'JetBrains Mono',monospace;color:#b9ad9d}
.hx .hx-next{display:flex;justify-content:center;align-items:center;gap:12px;min-height:44px;background:rgba(0,0,0,0.85);border-top:5px dotted #3a332c;font-size:10px;letter-spacing:.3em;color:#c5baab}.hx-next b{color:#ff7a3d;font-size:15px}
@media (max-width:860px){.hx-split{grid-template-columns:minmax(0,1fr)}}
@media (min-width:861px) and (max-height:780px){.hx .hx-body{padding-top:24px!important;padding-bottom:14px!important}.hx-kicker{margin-bottom:8px!important}.hx h1{font-size:min(6vw,8.6vh)}.hx-split{margin-top:14px!important;padding-top:14px!important}.hx-who{gap:8px}.hx-role{font-size:22px}.hx .hx-tabs button{min-height:32px}.hx pre{min-height:0;line-height:1.5;padding-top:6px!important}.hx .hx-send{min-height:32px}.hx-foot dl>div{padding-top:8px!important;padding-bottom:8px!important}.hx dt{margin-bottom:2px!important}.hx dd{font-size:23px}.hx .hx-next{min-height:30px}}
@media (max-width:560px){.hx .hx-body{padding-top:28px!important;justify-content:flex-start}.hx .hx-mini{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));width:100%;margin-top:6px!important;border-block:1px solid #3a2c22}.hx-mini li{padding:8px 4px!important;font-size:9px;color:#b9ad9d}.hx-mini b{display:block;font:400 24px/1.2 var(--serif);color:#f3eadc}.hx-ctas{width:100%;flex-wrap:nowrap}.hx .hx-cta{flex:1 1 0;flex-direction:column;justify-content:center;gap:2px;padding:6px!important;font-size:11px;letter-spacing:.08em;text-align:center}.hx .hx-foot dl{display:none}}
`;
