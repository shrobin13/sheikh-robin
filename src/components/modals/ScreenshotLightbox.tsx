"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect } from "react";

interface ScreenshotLightboxProps {
  imageUrl: string | null;
  title: string;
  onClose: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ScreenshotLightbox({
  imageUrl,
  title,
  onClose,
}: ScreenshotLightboxProps) {
  useEffect(() => {
    if (!imageUrl) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [imageUrl, onClose]);

  return (
    <AnimatePresence>
      {imageUrl && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B120C]/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} screenshot preview`}
        >
          <m.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: EASE }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-xl border-2 border-[#4A2C1A] bg-[#FAF2E1] p-3 shadow-[8px_8px_0px_#4A2C1A]"
          >
            <div className="mb-2 flex items-center justify-between border-b border-dashed border-[#4A2C1A]/30 pb-2">
              <p className="font-western-serif text-sm font-bold text-[#2F1B10]">
                {title}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded border-2 border-[#4A2C1A] bg-[#EFE3C8] px-2.5 py-0.5 font-mono text-xs font-bold text-[#2F1B10] shadow-[2px_2px_0px_#4A2C1A] transition hover:bg-[#E4D2AF] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              >
                Close [ESC]
              </button>
            </div>
            <div className="relative aspect-video w-full overflow-hidden rounded border border-[#4A2C1A] bg-[#24364D]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageUrl}
                alt={`${title} screenshot`}
                className="h-full w-full object-contain"
              />
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
