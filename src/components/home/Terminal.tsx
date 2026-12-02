"use client";

import { useEffect, useState } from "react";
import { useAppReducedMotion } from "@/lib/reduced-motion";

interface RobinPayload {
  role: string;
  stack: string[];
  status: string;
  shift: string;
}

const FALLBACK_DATA: RobinPayload = {
  role: "Full-Stack & Backend",
  stack: ["TypeScript", "Node", "Next.js", "PostgreSQL"],
  status: "open to remote internships",
  shift: "UTC+6 friendly",
};

export function Terminal() {
  const reducedMotion = useAppReducedMotion();
  const [data, setData] = useState<RobinPayload>(FALLBACK_DATA);
  const [visibleChars, setVisibleChars] = useState<number>(Infinity);

  useEffect(() => {
    let active = true;

    fetch("/api/robin")
      .then((res) => (res.ok ? res.json() : FALLBACK_DATA))
      .then((json: RobinPayload) => {
        if (!active) return;
        setData(json);
      })
      .catch(() => {
        // fallback already set
      });

    return () => {
      active = false;
    };
  }, []);

  const formatted = JSON.stringify(data, null, 2);

  useEffect(() => {
    if (reducedMotion) return;

    let idx = 0;
    const timer = window.setInterval(() => {
      idx += 3;
      if (idx >= formatted.length) {
        setVisibleChars(Infinity);
        window.clearInterval(timer);
      } else {
        setVisibleChars(idx);
      }
    }, 18);

    return () => window.clearInterval(timer);
  }, [formatted, reducedMotion]);

  const displayed =
    reducedMotion || visibleChars === Infinity
      ? formatted
      : formatted.slice(0, visibleChars);

  return (
    <div className="relative">
      {/* Subtle sun glow behind the terminal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 -z-10 opacity-80"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(226, 85, 45, 0.14) 0%, rgba(201, 166, 107, 0.08) 45%, transparent 72%)",
        }}
      />

      <div
        aria-label="Developer API response from /api/robin"
        className="border border-[#8A8174]/30 bg-[#0F0D0B]/90 py-4 px-4 md:px-5"
      >
      <div className="mb-3 flex items-center justify-between border-b border-[#8A8174]/15 pb-2 font-mono text-[11px] tracking-[0.16em] text-[#8A8174]">
        <span>
          <span className="text-[#E2552D]">GET</span> /api/robin
        </span>
        <span className="text-[#C9A66B]">200 OK</span>
      </div>

      <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-[#F2E9DC]">
        <code>
          {displayed.split("\n").map((line, i) => {
            const keyMatch = line.match(/^(\s*)"([^"]+)":(.*)$/);
            if (!keyMatch) {
              return (
                <span key={i} className="block text-[#8A8174]">
                  {line}
                </span>
              );
            }
            const [, indent, key, rest] = keyMatch;
            return (
              <span key={i} className="block">
                {indent}
                <span className="text-[#C9A66B]">&quot;{key}&quot;</span>
                <span className="text-[#8A8174]">:</span>
                <span className="text-[#F2E9DC]">{rest}</span>
              </span>
            );
          })}
          {!reducedMotion && (
            <span
              aria-hidden="true"
              className="inline-block h-3.5 w-1.5 translate-y-0.5 bg-[#E2552D] animate-pulse"
            />
          )}
        </code>
      </pre>
      </div>
    </div>
  );
}
