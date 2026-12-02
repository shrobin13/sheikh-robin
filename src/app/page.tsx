import { Suspense } from "react";
import { FrontierMatrixRain } from "@/components/effects/FrontierMatrixRain";
import { CactusIcon, SouthwestDivider } from "@/components/icons/WesternIcons";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MesaHorizon } from "@/components/MesaHorizon";
import { AdminProvider } from "@/components/providers/AdminProvider";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeritageSection } from "@/components/sections/HeritageSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsPortal } from "@/components/sections/ProjectsPortal";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { PROJECTS } from "@/data/portfolio";

export default function PortfolioPage() {
  return (
    <AdminProvider>
      <div className="relative min-h-screen overflow-x-clip bg-[#F4EAD5] text-[#2F1B10]">
        {/* Side-Rail Frontier Matrix Rain (1280px+ / xl) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-y-0 left-0 z-0 hidden w-36 select-none overflow-hidden xl:block 2xl:w-64"
        >
          <FrontierMatrixRain variant="parchment" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-y-0 right-0 z-0 hidden w-36 select-none overflow-hidden xl:block 2xl:w-64"
        >
          <FrontierMatrixRain variant="parchment" />
        </div>

        {/* Wide-Screen Left & Right Frontier Trail Rails (1280px+ / xl) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed bottom-80 left-6 top-24 z-0 hidden select-none flex-col items-center justify-between xl:flex"
        >
          <span className="h-2 w-2 rotate-45 bg-[#B84A32]/25" />
          <div className="my-3 w-px flex-1 border-l border-dashed border-[#4A2C1A]/15" />
          <span className="-rotate-90 whitespace-nowrap font-mono text-[10px] font-bold tracking-[0.25em] text-[#4A2C1A]/25">
            23.60° N · 89.84° E
          </span>
          <div className="my-3 w-px flex-1 border-l border-dashed border-[#4A2C1A]/15" />
          <span className="h-2 w-2 rotate-45 bg-[#3F624D]/25" />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none fixed bottom-80 right-6 top-24 z-0 hidden select-none flex-col items-center justify-between xl:flex"
        >
          <span className="h-2 w-2 rotate-45 bg-[#3F624D]/25" />
          <div className="my-3 w-px flex-1 border-l border-dashed border-[#4A2C1A]/15" />
          <span className="rotate-90 whitespace-nowrap font-mono text-[10px] font-bold tracking-[0.25em] text-[#4A2C1A]/25">
            TRAIL LOG // 2026
          </span>
          <div className="my-3 w-px flex-1 border-l border-dashed border-[#4A2C1A]/15" />
          <span className="h-2 w-2 rotate-45 bg-[#B84A32]/25" />
        </div>

        {/* Staggered Saguaro Cacti in Lower Side Gutters (1280px+ / xl) */}
        <CactusIcon
          aria-hidden="true"
          className="pointer-events-none absolute bottom-24 left-6 z-0 hidden h-56 w-auto select-none text-[#3F624D]/20 xl:block"
        />
        <CactusIcon
          aria-hidden="true"
          className="pointer-events-none absolute bottom-24 right-6 z-0 hidden h-44 w-auto -scale-x-100 select-none text-[#3F624D]/20 xl:block"
        />

        <Header />

        <main
          id="top"
          className="bg-desert-grain relative z-10 mx-auto max-w-5xl space-y-20 px-6 py-14 sm:py-20"
        >
          <HeroSection />
          <SouthwestDivider />
          <Suspense fallback={<ProjectsSection initialProjects={PROJECTS} />}>
            <ProjectsPortal />
          </Suspense>
          <SkillsSection />
          <HeritageSection />
          <ContactSection />
        </main>

        <MesaHorizon />
        <Footer />
      </div>
    </AdminProvider>
  );
}
