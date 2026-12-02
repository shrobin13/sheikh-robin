"use client";

import { MotionConfig, useReducedMotion as useFramerReducedMotion } from "framer-motion";
import { createContext, useContext } from "react";

const ReducedMotionContext = createContext<boolean>(false);

export function ReducedMotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const prefersReduced = Boolean(useFramerReducedMotion());

  return (
    <MotionConfig
      reducedMotion="user"
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <ReducedMotionContext.Provider value={prefersReduced}>
        {children}
      </ReducedMotionContext.Provider>
    </MotionConfig>
  );
}

export function useAppReducedMotion(): boolean {
  return useContext(ReducedMotionContext);
}
