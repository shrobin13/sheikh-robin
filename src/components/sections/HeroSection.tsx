"use client";

import { m } from "framer-motion";
import Image from "next/image";
import { DecryptText } from "@/components/effects/DecryptText";
import { TelegraphBio } from "@/components/effects/TelegraphBio";
import { CactusIcon, CowboyBootIcon } from "@/components/icons/WesternIcons";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { PROFILE } from "@/data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeSettle = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease: EASE },
});

export function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-xl border-2 border-[#4A2C1A] bg-[#FAF2E1] p-8 shadow-[6px_6px_0px_#4A2C1A] sm:p-12">
      <div className="pointer-events-none absolute inset-2 rounded-lg border border-dashed border-[#B84A32]/40" />

      <div className="relative grid items-center gap-10 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-6">
          <m.div
            {...fadeSettle(0)}
            className="font-western-serif inline-flex items-center gap-2 rounded-full border border-[#3F624D] bg-[#3F624D]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#2E4A39]"
          >
            <CactusIcon className="h-4 w-4 text-[#3F624D]" />
            {PROFILE.locationBadge}
          </m.div>

          <m.div {...fadeSettle(0.08)} className="space-y-3">
            <p className="font-western-serif text-sm font-bold uppercase tracking-[0.2em] text-[#B84A32]">
              <DecryptText text={PROFILE.fullName} durationMs={900} />
            </p>
            <h1 className="font-western-display max-w-3xl text-3xl leading-tight tracking-wide text-[#2F1B10] sm:text-5xl">
              {PROFILE.headlinePrefix}{" "}
              <span className="text-[#B84A32]">
                <DecryptText text={PROFILE.headlineHighlight} durationMs={900} />
              </span>{" "}
              {PROFILE.headlineSuffix}
            </h1>
          </m.div>

          <m.p
            {...fadeSettle(0.16)}
            className="font-western-serif max-w-2xl text-base leading-relaxed text-[#5C3A21]"
          >
            <TelegraphBio text={PROFILE.bio} speedMs={28} maxLength={400} />
          </m.p>

          <m.div
            {...fadeSettle(0.24)}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <a
              href="#projects"
              className="font-western-serif inline-flex items-center gap-2 rounded border-2 border-[#4A2C1A] bg-[#B84A32] px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-[#FAF2E1] shadow-[3px_3px_0px_#4A2C1A] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#9E3C27] hover:shadow-[4px_4px_0px_#4A2C1A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              <CowboyBootIcon className="h-4 w-4" />
              Explore Trail Log
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="font-western-serif rounded border-2 border-[#4A2C1A] bg-[#EFE3C8] px-4 py-2.5 text-sm font-bold text-[#2F1B10] shadow-[3px_3px_0px_#4A2C1A] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#E4D2AF] hover:shadow-[4px_4px_0px_#4A2C1A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="font-western-serif rounded border-2 border-[#4A2C1A] bg-[#EFE3C8] px-4 py-2.5 text-sm font-bold text-[#2F1B10] shadow-[3px_3px_0px_#4A2C1A] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#E4D2AF] hover:shadow-[4px_4px_0px_#4A2C1A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              LinkedIn
            </a>
            <CopyEmailButton email={PROFILE.email} />
          </m.div>
        </div>

        {/* Framed Studio Portrait — Leather-Bound Dispatch Print */}
        <m.div
          {...fadeSettle(0.18)}
          className="mx-auto w-full max-w-[300px] lg:max-w-none"
        >
          <div className="group relative rounded-lg border-2 border-[#4A2C1A] bg-[#EFE3C8] p-2 shadow-[5px_5px_0px_#4A2C1A] transition duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0px_#4A2C1A]">
            {/* Brass / Ochre Corner Rivets */}
            <span
              aria-hidden="true"
              className="absolute left-1.5 top-1.5 z-10 h-2 w-2 rounded-full border border-[#4A2C1A] bg-[#D99B43]"
            />
            <span
              aria-hidden="true"
              className="absolute right-1.5 top-1.5 z-10 h-2 w-2 rounded-full border border-[#4A2C1A] bg-[#D99B43]"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-1.5 left-1.5 z-10 h-2 w-2 rounded-full border border-[#4A2C1A] bg-[#D99B43]"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-1.5 right-1.5 z-10 h-2 w-2 rounded-full border border-[#4A2C1A] bg-[#D99B43]"
            />

            <div className="relative aspect-[4/5] w-full overflow-hidden rounded border border-[#4A2C1A]/60 bg-[#1B1917]">
              <Image
                src={PROFILE.portraitUrl}
                alt={`${PROFILE.fullName} studio portrait`}
                fill
                priority
                sizes="(max-width: 1024px) 300px, 340px"
                className="object-cover object-top sepia-[0.18] contrast-[1.05] transition duration-500 group-hover:sepia-0 group-hover:contrast-100"
              />
            </div>

            <div className="mt-2 flex items-center justify-between border-t border-dashed border-[#4A2C1A]/30 px-1 pt-1.5 font-mono text-[10px] font-bold tracking-widest text-[#4A2C1A]">
              <span>{PROFILE.portraitCaption}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#3F624D]" />
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
