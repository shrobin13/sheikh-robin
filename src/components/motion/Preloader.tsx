"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { useAppReducedMotion } from "@/lib/reduced-motion";

const STORAGE_KEY = "noir_preloader_seen";

function notifyPreloaderDone() {
  window.dispatchEvent(new CustomEvent("noir:preloader-done"));
}

export function Preloader() {
  const reducedMotion = useAppReducedMotion();
  const [visible, setVisible] = useState(false);

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore storage errors
    }
    setVisible(false);
    notifyPreloaderDone();
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      notifyPreloaderDone();
      return;
    }
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") {
        notifyPreloaderDone();
        return;
      }
    } catch {
      notifyPreloaderDone();
      return;
    }

    const startRaf = requestAnimationFrame(() => {
      setVisible(true);
    });

    const timer = window.setTimeout(() => {
      dismiss();
    }, 1900);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === "Escape") {
        dismiss();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(startRaf);
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [reducedMotion, dismiss]);

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Opening title sequence"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(50% 0% 50% 0%)",
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B0A09] px-6"
        >
          <div className="w-full max-w-md space-y-6 text-center">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="h-px w-full origin-left bg-gradient-to-r from-transparent via-[#ff7a3d] to-transparent"
            />
            <motion.p
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 0.35,
                duration: 0.85,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-mono text-sm md:text-base tracking-[0.38em] text-[#f3eadc] uppercase"
            >
              SHEIKH ROBIN
            </motion.p>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="h-px w-full origin-right bg-gradient-to-r from-transparent via-[#8A8174]/50 to-transparent"
            />
          </div>

          <button
            type="button"
            onClick={dismiss}
            className="mt-12 font-mono text-xs tracking-[0.2em] text-[#8A8174] uppercase border border-[#8A8174]/30 px-4 py-2 transition-colors hover:border-[#ff7a3d] hover:text-[#f3eadc]"
          >
            Skip [Enter]
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
