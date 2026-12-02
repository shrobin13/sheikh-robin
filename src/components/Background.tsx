"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useAppReducedMotion } from "@/lib/reduced-motion";
import AshCanvas from "./AshCanvas";

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export default function Background() {
  const reduce = useAppReducedMotion();

  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 75, damping: 28, mass: 0.5 });

  // Scroll-driven horizon parallax: subtle sun rise/set & ridge push-in
  const worldY = useTransform(p, [0, 0.5, 0.85, 1], ["0vh", "8vh", "4vh", "0vh"]);
  const sunY = useTransform(p, [0, 0.45, 0.85, 1], ["0vh", "10vh", "4vh", "-2vh"]);
  const sunScale = useTransform(p, [0, 0.5, 1], [1, 0.94, 1.08]);
  const duskOpacity = useTransform(p, [0, 0.45, 0.8, 1], [1, 0.65, 0.85, 1]);
  const farX = useTransform(p, [0, 1], ["0vw", "-2.5vw"]);
  const nearX = useTransform(p, [0, 1], ["0vw", "-5vw"]);
  const ridgeScale = useTransform(p, [0, 1], [1, 1.06]);

  return (
    <div
      data-bg-layer=""
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Deep noir sky base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #080706 0%, #0d0907 52%, #1d0d07 84%, #2a1209 100%)",
        }}
      />

      {/* Scene 04 ember horizon atmosphere */}
      <motion.div
        className="absolute inset-0"
        style={{
          opacity: reduce ? 0.9 : duskOpacity,
          background:
            "linear-gradient(180deg, transparent 42%, rgba(42, 18, 9, 0.55) 76%, rgba(74, 31, 13, 0.92) 100%)",
        }}
      />

      {/* Horizon world: ember sun + far ridge + realistic foreground ridge */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ y: reduce ? "0vh" : worldY }}
      >
        {/* Ember sun */}
        <motion.div
          className="absolute right-[8%] bottom-[calc(10vh-240px)] h-[480px] w-[480px] max-sm:right-[-160px] max-sm:h-[360px] max-sm:w-[360px] rounded-full will-change-transform"
          style={{
            y: reduce ? "0vh" : sunY,
            scale: reduce ? 1 : sunScale,
            background:
              "radial-gradient(circle, #ffb46b 0%, #e8622c 28%, rgba(168, 58, 20, 0.45) 48%, rgba(74, 31, 13, 0) 70%)",
          }}
        />

        {/* Far atmospheric ridge */}
        <motion.svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute -left-[6vw] bottom-[4vh] block h-[18vh] min-h-[110px] w-[112vw] will-change-transform"
          style={{ x: reduce ? "0vw" : farX }}
        >
          <path
            d="M0 120V82L95 76L160 52L240 58L320 84L440 72L540 44L660 48L740 82L880 78L980 42L1070 46L1150 74L1290 62L1390 80L1440 76V120Z"
            fill="#160c08"
            stroke="rgba(122, 58, 29, 0.45)"
            strokeWidth="1"
          />
        </motion.svg>

        {/* Foreground realistic ridge silhouette (Scene 04) */}
        <motion.svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="absolute -left-[6vw] bottom-0 block h-[15vh] min-h-[90px] w-[112vw] origin-bottom will-change-transform"
          style={{
            x: reduce ? "0vw" : nearX,
            scale: reduce ? 1 : ridgeScale,
          }}
        >
          <path
            fill="#080706"
            d="M0 90V66L120 62L170 40H300L335 64L520 70L700 66L760 74L960 76L1010 58L1040 30H1085L1105 56L1180 68L1270 52H1340L1380 70L1440 66V90Z"
          />
        </motion.svg>
      </motion.div>

      {/* Drifting ash particles */}
      <AshCanvas />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 48%, rgba(0, 0, 0, 0.72) 100%)",
        }}
      />

      {/* Animated film grain */}
      <motion.div
        className="absolute -inset-[10%] opacity-[0.08] will-change-transform"
        style={{ backgroundImage: GRAIN }}
        animate={
          reduce ? undefined : { x: [0, -4, 3, -2, 0], y: [0, 3, -4, 2, 0] }
        }
        transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}
