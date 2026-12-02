"use client";

import {
  MotionConfig,
  useReducedMotion as useFramerReducedMotion,
} from "framer-motion";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { ease } from "@/lib/motion";

const ReducedMotionContext = createContext<boolean>(false);

function subscribeNothing() {
  return () => {};
}

function getStaticParamSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).has("static");
}

export function ReducedMotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const prefersReduced = Boolean(useFramerReducedMotion());
  const isStaticParam = useSyncExternalStore(
    subscribeNothing,
    getStaticParamSnapshot,
    () => false
  );
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setHydrated(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  const activeReduced = hydrated ? prefersReduced || isStaticParam : false;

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
