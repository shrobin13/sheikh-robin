"use client";

import { m } from "framer-motion";

interface IconProps {
  className?: string;
}

/** Minimalist Saguaro Cactus SVG emblem. */
export function CactusIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21V5a2 2 0 1 0-4 0v16"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21V5a2 2 0 0 1 2 2v14"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 13H6a2 2 0 0 1-2-2V9a1.5 1.5 0 0 1 3 0v2"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14 11h2a2 2 0 0 0 2-2V7a1.5 1.5 0 0 0-3 0v2"
      />
      <path strokeLinecap="round" d="M5 21h14" />
    </svg>
  );
}

/** Stylized Western Boot SVG badge. */
export function CowboyBootIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 4h6l-1 9 4.5 2.2c1.2.6 1.5 1.4 1.5 2.3V19H5v-2.5l2-1.5L8 4Z"
      />
      <path strokeLinecap="round" d="M5 19h14M8.5 8.5h4.5M8 19v2h3v-2" />
    </svg>
  );
}

const EASE = [0.22, 1, 0.36, 1] as const;

/** Southwestern geometric textile divider with center-outward draw animation. */
export function SouthwestDivider() {
  return (
    <div className="flex items-center gap-3 py-2" aria-hidden="true">
      <m.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="h-[2px] flex-1 origin-right bg-[#B84A32]/30"
      />
      <m.svg
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.35, ease: EASE }}
        viewBox="0 0 120 16"
        className="h-4 w-28 text-[#B84A32]"
      >
        <polygon points="8,8 16,2 24,8 16,14" fill="currentColor" />
        <polygon points="36,8 44,2 52,8 44,14" fill="#3F624D" />
        <polygon
          points="60,8 68,1 76,8 68,15"
          fill="none"
          stroke="#4A2C1A"
          strokeWidth="2"
        />
        <polygon points="84,8 92,2 100,8 92,14" fill="#3F624D" />
        <polygon points="104,8 112,2 120,8 112,14" fill="currentColor" />
      </m.svg>
      <m.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="h-[2px] flex-1 origin-left bg-[#B84A32]/30"
      />
    </div>
  );
}
