"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { ease } from "@/lib/motion";
import { useAppReducedMotion } from "@/lib/reduced-motion";

export function NavLink({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  const reduce = useAppReducedMotion();
  const [on, setOn] = useState(false);
  const transition = reduce ? { duration: 0 } : { duration: 0.6, ease };

  return (
    <Link
      href={href}
      onMouseEnter={() => setOn(true)}
      onMouseLeave={() => setOn(false)}
      onFocus={() => setOn(true)}
      onBlur={() => setOn(false)}
      className="relative block overflow-hidden font-mono text-xs uppercase tracking-[0.18em] text-[var(--fg)] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--sand)]"
    >
      {/* Label rolls up and out */}
      <motion.span
        className="block"
        animate={on ? { y: "-100%" } : { y: "0%" }}
        transition={transition}
      >
        {children}
      </motion.span>

      {/* Ember copy rolls in from below */}
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 block text-[var(--ember)]"
        initial={{ y: "100%" }}
        animate={on ? { y: "0%" } : { y: "100%" }}
        transition={transition}
      >
        {children}
      </motion.span>

      {/* Hairline draws under the link */}
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 block h-px origin-left bg-[var(--ember)]"
        initial={{ scaleX: 0 }}
        animate={on ? { scaleX: 1 } : { scaleX: 0 }}
        transition={transition}
      />
    </Link>
  );
}
