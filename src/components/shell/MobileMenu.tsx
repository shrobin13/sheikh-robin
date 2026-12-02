'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1] as const;
const emptySubscribe = () => () => {};
type Item = { href: string; label: string };

export function MobileMenu({ links }: { links: Item[] }) {
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const firstLink = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const dur = reduce ? 0 : 0.8;

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = 'hidden';
    firstLink.current?.focus();
    // shortcut: no focus trap; add one if the menu ever gets more than a handful of links
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((o) => !o)}
        className="relative z-[60] flex h-10 w-10 flex-col items-end justify-center gap-[6px] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--sand)]"
      >
        <motion.span
          aria-hidden
          className="block h-px w-6 origin-right bg-[var(--fg)]"
          animate={open ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }}
          transition={{ duration: dur, ease: EASE }}
        />
        <motion.span
          aria-hidden
          className="block h-px w-6 origin-right bg-[var(--ember)]"
          animate={open ? { rotate: -45, y: -3.5, scaleX: 1 } : { rotate: 0, y: 0, scaleX: 0.67 }}
          transition={{ duration: dur, ease: EASE }}
        />
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                id="mobile-menu"
                role="dialog"
                aria-modal="true"
                aria-label="Site menu"
                initial={{ y: '-100%' }}
                animate={{ y: '0%' }}
                exit={{ y: '-100%' }}
                transition={{ duration: dur, ease: EASE }}
                className="fixed inset-0 z-50 bg-[#0B0A09] md:hidden"
              >
                <nav aria-label="Mobile" className="flex h-full flex-col justify-center gap-5 px-8">
                  {links.map((l, i) => (
                    <motion.div
                      key={l.href}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: dur, ease: EASE, delay: reduce ? 0 : 0.2 + i * 0.07 }}
                    >
                      <Link
                        ref={i === 0 ? firstLink : undefined}
                        href={l.href}
                        onClick={() => setOpen(false)}
                        style={{ fontFamily: 'var(--serif)' }}
                        className="block text-[clamp(40px,12vw,68px)] leading-none text-[var(--fg)] transition-colors hover:text-[var(--ember)] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--sand)]"
                      >
                        {l.label}
                      </Link>
                    </motion.div>
                  ))}
                </nav>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}
