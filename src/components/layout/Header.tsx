import { CactusIcon } from "@/components/icons/WesternIcons";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b-2 border-[#4A2C1A]/20 bg-[#F4EAD5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="font-western-display flex items-center gap-2 text-base tracking-wide text-[#4A2C1A]"
        >
          <CactusIcon className="h-5 w-5 text-[#3F624D]" />
          <span>
            {PROFILE.brandName}
            <span className="text-[#B84A32]">{PROFILE.brandSuffix}</span>
          </span>
        </a>

        <nav className="font-western-serif hidden gap-6 text-sm font-bold uppercase tracking-wider text-[#5C3A21] sm:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-[#B84A32]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={`mailto:${PROFILE.email}`}
          className="font-western-serif rounded border-2 border-[#7E2D1C] bg-[#B84A32] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FDF7EB] shadow-[2px_2px_0px_#4A2C1A] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#9E3C27] hover:shadow-[3px_3px_0px_#4A2C1A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        >
          For Hire
        </a>
      </div>
    </header>
  );
}
