"use client";

import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getLenis } from "@/lib/lenis";
import { useAppReducedMotion } from "@/lib/reduced-motion";
import { NAV_ITEMS, SITE } from "@/lib/site-data";

const EASE = [0.16, 1, 0.3, 1] as const;
const LINKS = NAV_ITEMS.filter((item) => item.href !== "/");
const pad2 = (n: number) => String(n).padStart(2, "0");

export function Nav() {
  const pathname = usePathname();
  const reduce = useAppReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mono, setMono] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      try {
        const stored = localStorage.getItem("noir-mono") === "true";
        setMono(stored);
        if (stored) {
          document.documentElement.dataset.mono = "true";
        } else {
          delete document.documentElement.dataset.mono;
        }
      } catch {
        // ignore storage errors
      }
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const toggleMono = () => {
    const next = !mono;
    setMono(next);
    if (next) {
      document.documentElement.dataset.mono = "true";
    } else {
      delete document.documentElement.dataset.mono;
    }
    try {
      localStorage.setItem("noir-mono", String(next));
    } catch {
      // ignore storage errors
    }
  };

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 24);
    if (Math.abs(latest - prev) > 3) {
      setHidden(latest > prev && latest > 220);
    }
  });

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setHidden(false);
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleOpenPalette = () => {
    window.dispatchEvent(new CustomEvent("noir:open-palette"));
  };

  const isRouteActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <m.header
          className="hx-nav"
          animate={
            reduce ? undefined : { y: hidden && !menuOpen ? "-100%" : "0%" }
          }
          transition={{ duration: 0.35, ease: EASE }}
          onFocus={() => setHidden(false)}
        >
          <style>{CSS}</style>

          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:bg-[#ff7a3d] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-[#140a05]"
          >
            Skip to content
          </a>

          <m.div
            className="hx-navbg"
            animate={{ opacity: scrolled || menuOpen ? 1 : 0 }}
          />

          <div className="hx-navin">
            <Link className="hx-logo" href="/">
              <i aria-hidden="true" />
              {SITE.brand}
            </Link>

            <nav
              aria-label="Primary"
              className="hx-links"
              onPointerLeave={() => setHovered(null)}
            >
              {LINKS.map((item, idx) => {
                const active = isRouteActive(item.href);
                const showPill = hovered ? hovered === item.label : active;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onPointerEnter={() => setHovered(item.label)}
                    onFocus={() => setHovered(item.label)}
                    onBlur={() => setHovered(null)}
                  >
                    {showPill && (
                      <m.span
                        layoutId="hx-pill"
                        className="hx-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                      />
                    )}
                    <sup aria-hidden="true">{pad2(idx + 2)}</sup>
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="hx-tools">
              <button
                type="button"
                className="hx-grade"
                aria-pressed={mono}
                onClick={toggleMono}
                aria-label="Monochrome colour grade"
                title={mono ? "Switch to colour" : "Switch to monochrome"}
              >
                <i aria-hidden="true" />
              </button>

              <button
                type="button"
                className="hx-key"
                onClick={handleOpenPalette}
                aria-label="Open command palette (Ctrl+K or Cmd+K)"
              >
                ⌘K
              </button>

              {SITE.resumeUrl ? (
                <a
                  className="hx-resume"
                  href={SITE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  RESUME ↗
                </a>
              ) : (
                <span
                  className="hx-resume hx-pending"
                  title="Resume link pending"
                >
                  RESUME ↗
                </span>
              )}

              <button
                type="button"
                className="hx-burger"
                aria-expanded={menuOpen}
                aria-controls="hx-menu"
                onClick={() => setMenuOpen((o) => !o)}
              >
                {menuOpen ? "CLOSE" : "MENU"}
              </button>
            </div>
          </div>

          <m.i
            className="hx-progress"
            style={{ scaleX: reduce ? 0 : scrollYProgress }}
            aria-hidden="true"
          />

          <AnimatePresence>
            {menuOpen && (
              <m.nav
                id="hx-menu"
                aria-label="Scene select"
                className="hx-menu"
                initial="off"
                animate="on"
                exit={{ opacity: 0 }}
                variants={{
                  off: { opacity: 0 },
                  on: { opacity: 1, transition: { staggerChildren: 0.06 } },
                }}
              >
                {LINKS.map((item, idx) => (
                  <m.div
                    key={item.href}
                    variants={{
                      off: { opacity: 0, y: 18 },
                      on: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.5, ease: EASE },
                      },
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                    >
                      <small>SCENE {pad2(idx + 2)}</small>
                      {item.label}
                    </Link>
                  </m.div>
                ))}
              </m.nav>
            )}
          </AnimatePresence>
        </m.header>
      </MotionConfig>
    </LazyMotion>
  );
}

const CSS = `
.hx-nav{position:sticky;top:0;left:0;right:0;z-index:60;height:64px;color:#f3eadc;font-family:var(--font-jetbrains-mono),'JetBrains Mono',ui-monospace,monospace;--serif:var(--font-instrument-serif),'Instrument Serif',Georgia,serif;--wide:80rem}
.hx-nav *{box-sizing:border-box}
.hx-nav a{color:inherit;text-decoration:none}
.hx-nav button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.hx-nav a:focus-visible,.hx-nav button:focus-visible{outline:2px solid #ff8a4c;outline-offset:3px}
.hx-navbg{position:absolute;inset:0;background:rgba(8,7,6,0.9);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-bottom:1px solid #2c2621}
.hx-navin{position:relative;z-index:2;max-width:var(--wide);height:100%;margin:0 auto!important;padding:0 24px!important;display:flex;align-items:center;justify-content:space-between;gap:16px}
@media (min-width:768px){.hx-navin{padding-inline:40px!important}}
.hx-logo{display:flex;align-items:center;gap:10px;min-height:44px;font-size:12px;letter-spacing:.24em;white-space:nowrap}
.hx-logo i{width:12px;height:12px;border-radius:50%;background:#ff7a3d;box-shadow:0 0 16px #e8622c}
.hx-links{display:flex;gap:4px}
.hx-links a{position:relative;display:flex;align-items:center;gap:6px;min-height:40px;padding:0 14px!important;font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:#c5baab}
.hx-links a:hover,.hx-links a[aria-current]{color:#f3eadc}
.hx-links sup{position:relative;font-size:9px;color:#e8b872}
.hx-links a>span:last-child{position:relative}
.hx-nav .hx-pill{position:absolute;inset:0;background:#2a1209;border-bottom:2px solid #ff7a3d}
.hx-tools{display:flex;align-items:center;gap:8px}
.hx-nav .hx-grade,.hx-nav .hx-key,.hx-nav .hx-burger{min-width:40px;height:40px;display:flex;align-items:center;justify-content:center;border:1px solid #3a2c22;font-size:11px}
.hx-grade i{width:16px;height:16px;border-radius:50%;background:linear-gradient(90deg,#ff7a3d 50%,#8a8580 50%)}
.hx-nav .hx-resume{display:flex;align-items:center;height:40px;padding:0 16px!important;font-size:11px;letter-spacing:.18em;background:#ff7a3d;color:#140a05;border:1px solid #ff7a3d;white-space:nowrap}
.hx-nav .hx-resume.hx-pending{background:#140b07;color:#ffb46b;border-style:dashed}
.hx-nav .hx-burger{display:none;padding:0 12px!important;letter-spacing:.16em}
.hx-nav .hx-progress{position:absolute;left:0;right:0;bottom:0;height:2px;background:#ff7a3d;transform-origin:left;z-index:3}
.hx-nav .hx-menu{position:fixed;inset:64px 0 0;height:calc(100dvh - 64px);background:rgba(8,7,6,0.96);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);display:flex;flex-direction:column;justify-content:center;gap:18px;padding:32px!important;z-index:55}
.hx-menu a{display:block;font:400 52px/1.1 var(--serif)}
.hx-menu small{display:block;font:11px var(--font-jetbrains-mono),'JetBrains Mono',monospace;letter-spacing:.24em;color:#e8b872}
@media (max-width:860px){.hx-links,.hx-nav .hx-key{display:none}.hx-nav .hx-burger{display:flex}}
@media (max-width:560px){.hx-logo{font-size:10px;letter-spacing:.16em}.hx-nav .hx-grade{display:none}}
`;
