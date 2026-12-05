"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { getLenis } from "@/lib/lenis";
import { useAppReducedMotion } from "@/lib/reduced-motion";

interface ChapterInfo {
  scene: string;
  title: string;
}

function getChapterForPath(href: string): ChapterInfo {
  const path = href.split("?")[0].split("#")[0] || "/";
  if (path === "/") return { scene: "SCENE 01 · INTRO", title: "Home" };
  if (path === "/work") return { scene: "SCENE 02 · WORK", title: "Work" };
  if (path.startsWith("/work/")) {
    const slug = path.replace("/work/", "");
    const titles: Record<string, string> = {
      notekoi: "NoteKoi",
      gearup: "GearUp",
      fecpc: "FECPC",
      proedge: "ProEdge",
      ledgerlens: "LedgerLens",
    };
    return {
      scene: "SCENE 02 · CASE STUDY",
      title: titles[slug] ?? slug,
    };
  }
  if (path === "/writing") return { scene: "SCENE 03 · WRITING", title: "Writing" };
  if (path.startsWith("/writing/")) {
    return { scene: "SCENE 03 · FIELD NOTE", title: "Field Note" };
  }
  if (path === "/about") return { scene: "SCENE 04 · ABOUT", title: "About" };
  if (path === "/uses") return { scene: "SCENE 04 · USES", title: "Uses" };
  return { scene: "SCENE", title: "Robin" };
}

function tween(
  duration: number,
  easeFn: (p: number) => number,
  onStep: (t: number) => void,
  isCancelled: () => boolean
): Promise<boolean> {
  return new Promise((resolve) => {
    const start = performance.now();
    const frame = (now: number) => {
      if (isCancelled()) {
        resolve(false);
        return;
      }
      const p = Math.min(Math.max((now - start) / duration, 0), 1);
      onStep(easeFn(p));
      if (p < 1) {
        requestAnimationFrame(frame);
      } else {
        resolve(true);
      }
    };
    requestAnimationFrame(frame);
  });
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function resetScroll() {
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(0, { immediate: true });
  }
  window.scrollTo(0, 0);
}

const easeInCubic = (p: number) => p * p * p;
const easeOutExpo = (p: number) => (p === 1 ? 1 : 1 - Math.pow(2, -9 * p));

export function PageTransition({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reducedMotion = useAppReducedMotion();

  const maskRef = useRef<SVGPathElement>(null);
  const seamRef = useRef<SVGPathElement>(null);
  const rimRef = useRef<SVGPathElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const busyRef = useRef(false);
  const navIdRef = useRef(0);
  const pendingScrollResetRef = useRef(false);

  const [hudVisible, setHudVisible] = useState(false);
  const [chapVisible, setChapVisible] = useState(false);
  const [chapter, setChapter] = useState<ChapterInfo>({
    scene: "SCENE 01 · INTRO",
    title: "Home",
  });
  const [reducedOpacity, setReducedOpacity] = useState(0);

  const drawAperture = useCallback((open: number) => {
    const mask = maskRef.current;
    const seam = seamRef.current;
    const rim = rimRef.current;
    if (!mask || !seam || !rim) return;

    const r = 78 * open;
    if (r < 0.25) {
      mask.setAttribute("d", "M-300 -300H400V400H-300Z");
      seam.setAttribute("d", "");
      rim.setAttribute("d", "");
      return;
    }

    const rot = ((20 + (1 - open) * 75) * Math.PI) / 180;
    const verts: Array<[number, number]> = [];
    for (let k = 0; k < 6; k++) {
      const a = rot + (k * Math.PI) / 3;
      verts.push([50 + r * Math.cos(a), 50 + r * Math.sin(a)]);
    }

    const hex =
      "M" +
      verts.map((q) => `${q[0].toFixed(2)} ${q[1].toFixed(2)}`).join("L") +
      "Z";

    let seams = "";
    for (let k = 0; k < 6; k++) {
      const a1 = verts[k];
      const b1 = verts[(k + 1) % 6];
      const dx = (b1[0] - a1[0]) / r;
      const dy = (b1[1] - a1[1]) / r;
      seams += `M${a1[0].toFixed(2)} ${a1[1].toFixed(2)}L${(
        b1[0] +
        dx * 70
      ).toFixed(2)} ${(b1[1] + dy * 70).toFixed(2)}`;
    }

    mask.setAttribute("d", `M-300 -300H400V400H-300Z${hex}`);
    seam.setAttribute("d", seams);
    rim.setAttribute("d", hex);
    rim.setAttribute("opacity", String(Math.min(1, (1 - open) * 2.2)));
  }, []);

  useEffect(() => {
    drawAperture(1);
  }, [drawAperture]);

  useEffect(() => {
    if (pendingScrollResetRef.current) {
      pendingScrollResetRef.current = false;
      resetScroll();
    }
  }, [pathname]);

  const resetOverlay = useCallback(() => {
    drawAperture(1);
    setChapVisible(false);
    setHudVisible(false);
    setReducedOpacity(0);
    if (overlayRef.current) {
      overlayRef.current.style.pointerEvents = "none";
    }
    busyRef.current = false;
  }, [drawAperture]);

  const triggerNavigation = useCallback(
    async (href: string) => {
      const cleanPath = href.split("?")[0].split("#")[0] || "/";
      if (busyRef.current || cleanPath === pathname) return;
      busyRef.current = true;
      const navId = ++navIdRef.current;
      const isCancelled = () => navIdRef.current !== navId;

      const info = getChapterForPath(href);
      setChapter(info);
      setHudVisible(true);
      if (overlayRef.current) {
        overlayRef.current.style.pointerEvents = "auto";
      }

      try {
        if (reducedMotion) {
          if (maskRef.current) maskRef.current.setAttribute("d", "");
          setReducedOpacity(1);
          await sleep(160);
          if (isCancelled()) return;
          pendingScrollResetRef.current = true;
          router.push(href);
          resetScroll();
          await sleep(80);
          if (isCancelled()) return;
          setReducedOpacity(0);
          await sleep(160);
          return;
        }

        // 1. Blades close
        const closed = await tween(
          520,
          easeInCubic,
          (t) => drawAperture(1 - t),
          isCancelled
        );
        if (!closed || isCancelled()) return;

        // 2. Subtle shutter click flash
        const fl = flashRef.current;
        if (fl) {
          fl.style.transition = "none";
          fl.style.opacity = "0.22";
          void fl.offsetWidth;
          fl.style.transition = "opacity 0.35s";
          fl.style.opacity = "0";
        }

        // 3. Navigate behind closed shutter & hold chapter title
        pendingScrollResetRef.current = true;
        router.push(href);
        resetScroll();
        setChapVisible(true);
        await sleep(520);
        if (isCancelled()) return;
        setChapVisible(false);
        await sleep(120);
        if (isCancelled()) return;

        // 4. Blades open
        await tween(900, easeOutExpo, (t) => drawAperture(t), isCancelled);
      } finally {
        if (!isCancelled()) {
          resetOverlay();
        }
      }
    },
    [drawAperture, pathname, reducedMotion, resetOverlay, router]
  );

  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref) return;
      if (
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        rawHref.endsWith(".pdf") ||
        rawHref.endsWith(".xml")
      ) {
        return;
      }

      const url = new URL(anchor.href, window.location.origin);
      if (url.origin !== window.location.origin) return;

      const targetPath = url.pathname + url.search;
      if (url.pathname === pathname) return;

      e.preventDefault();
      void triggerNavigation(targetPath);
    };

    const onCustomNavigate = (e: Event) => {
      const detail = (e as CustomEvent<{ href?: string }>).detail;
      if (detail?.href) {
        void triggerNavigation(detail.href);
      }
    };

    const onPopState = () => {
      if (busyRef.current) {
        navIdRef.current += 1;
        resetOverlay();
      }
    };

    document.addEventListener("click", onDocumentClick, true);
    window.addEventListener("noir:navigate", onCustomNavigate);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onDocumentClick, true);
      window.removeEventListener("noir:navigate", onCustomNavigate);
      window.removeEventListener("popstate", onPopState);
    };
  }, [pathname, resetOverlay, triggerNavigation]);

  return (
    <>
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60]"
        style={
          reducedMotion
            ? {
                backgroundColor: "#050403",
                opacity: reducedOpacity,
                transition: "opacity 0.25s",
              }
            : undefined
        }
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
        >
          <path ref={maskRef} fill="#050403" fillRule="evenodd" />
          <path
            ref={seamRef}
            fill="none"
            stroke="rgba(242, 233, 220, 0.09)"
            strokeWidth="0.18"
          />
          <path
            ref={rimRef}
            fill="none"
            stroke="#ff7a3d"
            strokeWidth="0.28"
            strokeLinejoin="round"
          />
        </svg>

        {chapVisible && (
          <div className="absolute inset-0 grid place-content-center text-center pointer-events-none">
            <div className="font-mono text-xs font-medium tracking-[0.2em] text-[#e8b872] uppercase">
              {chapter.scene}
            </div>
            <div className="mt-3 font-display text-4xl sm:text-6xl leading-none text-[#f3eadc]">
              {chapter.title}
            </div>
          </div>
        )}

        {hudVisible && (
          <div className="absolute inset-x-0 bottom-6 flex justify-between px-6 md:px-12 font-mono text-xs text-[#A89F92]">
            <span>
              <i className="not-italic text-[#ff7a3d]">●</i> REC
            </span>
            <span>f/1.8 · 1/48 · ISO 800</span>
          </div>
        )}

        <div
          ref={flashRef}
          className="pointer-events-none absolute inset-0 bg-white opacity-0"
        />
      </div>

      {children}
    </>
  );
}
