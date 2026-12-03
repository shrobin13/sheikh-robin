"use client";

import { LazyMotion, domAnimation, m, useInView } from "framer-motion";
import { useRef } from "react";
import { useAppReducedMotion } from "@/lib/reduced-motion";

const ITEMS = [
  "TypeScript",
  "Node.js",
  "NestJS",
  "PostgreSQL",
  "Redis",
  "Next.js",
];

export function Marquee() {
  const rootRef = useRef<HTMLDivElement>(null);
  const visible = useInView(rootRef);
  const reduce = useAppReducedMotion();
  const strip = [...ITEMS, ...ITEMS];

  if (reduce) {
    return (
      <div className="border-y border-[#c9a66b]/15 bg-[rgba(8,7,6,0.42)] px-6 py-4 backdrop-blur-[6px]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-7 gap-y-2 font-display text-[26px] leading-none text-[#f3eadc]">
          {ITEMS.map((item, i) => (
            <span key={item} className="inline-flex items-center">
              <span>{item}</span>
              {i < ITEMS.length - 1 && (
                <i
                  aria-hidden="true"
                  className="ml-7 not-italic text-[14px] text-[#e8622c]"
                >
                  ✦
                </i>
              )}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <LazyMotion features={domAnimation} strict>
      <div
        ref={rootRef}
        aria-label={`Core stack: ${ITEMS.join(", ")}`}
        className="overflow-hidden border-y border-[#c9a66b]/15 bg-[rgba(8,7,6,0.42)] py-3.5 whitespace-nowrap backdrop-blur-[6px] select-none [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"
      >
        <m.div
          aria-hidden="true"
          className="flex w-max will-change-transform"
          animate={visible ? { x: ["0%", "-50%"] } : { x: "0%" }}
          transition={{
            duration: 24,
            ease: "linear",
            repeat: visible ? Infinity : 0,
          }}
        >
          {[0, 1].map((half) => (
            <span key={half} className="inline-flex items-center">
              {strip.map((item, i) => (
                <b
                  key={`${half}-${i}`}
                  className="inline-block min-w-[max(260px,13vw)] font-display text-[30px] leading-none font-normal text-[#f3eadc]"
                >
                  {item}
                  <i className="ml-7 align-middle not-italic text-[14px] text-[#e8622c]">
                    ✦
                  </i>
                </b>
              ))}
            </span>
          ))}
        </m.div>
      </div>
    </LazyMotion>
  );
}
