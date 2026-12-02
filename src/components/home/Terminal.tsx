"use client";

import { motion, stagger, useAnimate } from "framer-motion";
import { useEffect, useState } from "react";
import { ease } from "@/lib/motion";
import { useAppReducedMotion } from "@/lib/reduced-motion";

interface RobinPayload {
  projects: number;
  problemsSolved: number;
  timezone: string;
  status: string;
}

const FALLBACK_DATA: RobinPayload = {
  projects: 4,
  problemsSolved: 190,
  timezone: "UTC+6",
  status: "open to remote internships",
};

export function Terminal() {
  const reducedMotion = useAppReducedMotion();
  const [data, setData] = useState<RobinPayload>(FALLBACK_DATA);
  const [scope, animate] = useAnimate();

  useEffect(() => {
    let active = true;
    fetch("/api/robin")
      .then((res) => (res.ok ? res.json() : FALLBACK_DATA))
      .then((json: RobinPayload) => {
        if (active && typeof json.projects === "number") {
          setData(json);
        }
      })
      .catch(() => {
        // fallback already set
      });
    return () => {
      active = false;
    };
  }, []);

  const lines = JSON.stringify(data, null, 2).split("\n");

  useEffect(() => {
    if (reducedMotion || !scope.current) return;

    const lineCtrl = animate(
      ".t-line",
      { opacity: [0, 1], x: [-6, 0] },
      { delay: stagger(0.12, { startDelay: 0.7 }), duration: 0.4, ease }
    );
    const statusCtrl = animate(
      ".t-status",
      { scale: [0.8, 1], opacity: [0, 1] },
      {
        delay: 0.7 + lines.length * 0.12,
        type: "spring",
        stiffness: 400,
        damping: 18,
      }
    );

    return () => {
      lineCtrl.stop();
      statusCtrl.stop();
    };
  }, [animate, lines.length, reducedMotion, scope]);

  return (
    <div
      ref={scope}
      aria-label="Developer API response from /api/robin"
      className="border border-[#F2E9DC]/20 bg-black/35 py-4 px-5"
    >
      <div className="mb-3 flex items-center justify-between border-b border-[#8A8174]/20 pb-2.5 font-mono text-xs tracking-[0.14em] text-[#A89F92]">
        <span>
          <span className="text-[#E2552D]">GET</span> /api/robin
        </span>
        <span
          className="t-status text-[#C9A66B]"
          style={reducedMotion ? undefined : { opacity: 0 }}
        >
          200 OK
        </span>
      </div>

      <pre className="whitespace-pre-wrap break-words font-mono text-xs sm:text-[13px] leading-[1.6] text-[#F2E9DC]">
        <code>
          {lines.map((line, i) => {
            const keyMatch = line.match(/^(\s*)"([^"]+)":(.*)$/);
            const isLast = i === lines.length - 1;

            return (
              <span
                key={i}
                className="t-line block leading-[1.6] will-change-transform"
                style={reducedMotion ? undefined : { opacity: 0 }}
              >
                {keyMatch ? (
                  <>
                    {keyMatch[1]}
                    <span className="text-[#C9A66B]">&quot;{keyMatch[2]}&quot;</span>
                    <span className="text-[#A89F92]">:</span>
                    <span className="text-[#F2E9DC]">{keyMatch[3]}</span>
                  </>
                ) : (
                  <span className="text-[#A89F92]">{line}</span>
                )}
                {isLast && !reducedMotion && (
                  <motion.span
                    aria-hidden="true"
                    className="ml-1 inline-block h-3.5 w-2 translate-y-0.5 bg-[#E2552D]"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{
                      repeat: 9,
                      duration: 1.1,
                      ease: "linear",
                      delay: 0.7 + lines.length * 0.12,
                    }}
                  />
                )}
              </span>
            );
          })}
        </code>
      </pre>
    </div>
  );
}
