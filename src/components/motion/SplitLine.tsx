"use client";

import { motion } from "framer-motion";
import { useAppReducedMotion } from "@/lib/reduced-motion";

interface SplitLineProps {
  lines: Array<{
    text: string;
    highlight?: string;
  }>;
  className?: string;
}

export function SplitLine({ lines, className = "" }: SplitLineProps) {
  const reducedMotion = useAppReducedMotion();

  return (
    <span className={`block ${className}`}>
      {lines.map((line, index) => {
        const hasHighlight =
          line.highlight && line.text.includes(line.highlight);
        const parts = hasHighlight
          ? line.text.split(line.highlight!)
          : [line.text];

        return (
          <span key={index} className="block overflow-hidden pb-[0.12em]">
            <motion.span
              className="block will-change-transform"
              initial={reducedMotion ? false : { y: "110%", opacity: 0.01 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.95,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
            >
              {hasHighlight ? (
                <>
                  {parts[0]}
                  <span className="relative inline-block italic text-[#F2E9DC]">
                    {line.highlight}
                    <motion.span
                      aria-hidden="true"
                      initial={reducedMotion ? false : { scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : {
                              duration: 0.9,
                              delay: 0.38 + index * 0.08,
                              ease: [0.22, 1, 0.36, 1],
                            }
                      }
                      className="absolute left-0 right-0 -bottom-1 h-[2px] origin-left bg-[#E2552D]"
                    />
                  </span>
                  {parts[1]}
                </>
              ) : (
                line.text
              )}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
