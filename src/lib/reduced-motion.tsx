"use client";

import { MotionConfig } from "framer-motion";
import { createContext, useContext, useSyncExternalStore } from "react";
import { ease } from "@/lib/motion";

const ReducedMotionContext = createContext<boolean>(false);

function subscribeReducedMotion(cb: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", cb);
  window.addEventListener("popstate", cb);
  return () => {
    mql.removeEventListener("change", cb);
    window.removeEventListener("popstate", cb);
  };
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    new URLSearchParams(window.location.search).has("static")
  );
}

export function ReducedMotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const activeReduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  return (
    <MotionConfig
      reducedMotion="user"
      transition={{
        duration: 0.9,
        ease,
      }}
    >
      <ReducedMotionContext.Provider value={activeReduced}>
        {children}
      </ReducedMotionContext.Provider>
    </MotionConfig>
  );
}

export function useAppReducedMotion(): boolean {
  return useContext(ReducedMotionContext);
}
