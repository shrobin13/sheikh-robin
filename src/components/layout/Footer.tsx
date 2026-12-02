import { cacheLife } from "next/cache";
import { PROFILE } from "@/data/portfolio";
import { SheriffLoginTrigger } from "./SheriffLoginTrigger";

export async function Footer() {
  "use cache";
  cacheLife("days");

  return (
    <footer className="relative z-10 border-t-2 border-[#4A2C1A]/20 bg-[#EFE3C8] py-8 text-center font-mono text-xs text-[#5C3A21]">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-6 sm:flex-row">
        <span>
          © {new Date().getFullYear()} {PROFILE.fullName} · Crafted in Next.js
          &amp; Tailwind CSS
        </span>
        <SheriffLoginTrigger />
      </div>
    </footer>
  );
}
