"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { PostMeta, ProjectMeta } from "@/lib/content";
import { getLenis } from "@/lib/lenis";
import { SITE, SKILL_CAST } from "@/lib/site-data";

interface PaletteItem {
  id: string;
  label: string;
  group: "Pages" | "Projects" | "Writing" | "Actions";
  href: string;
  external?: boolean;
}

export function CommandOverlay({
  projects,
  posts,
}: {
  projects: ProjectMeta[];
  posts: PostMeta[];
}) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [termInput, setTermInput] = useState("");
  const [termLines, setTermLines] = useState<string[]>([
    "ROBIN-SH // type 'help' for commands, 'exit' to close.",
  ]);

  const paletteInputRef = useRef<HTMLInputElement>(null);
  const termInputRef = useRef<HTMLInputElement>(null);

  const items: PaletteItem[] = useMemo(() => {
    const pages: PaletteItem[] = [
      { id: "p-home", label: "Home", group: "Pages", href: "/" },
      { id: "p-work", label: "Work Archive", group: "Pages", href: "/work" },
      { id: "p-writing", label: "Writing", group: "Pages", href: "/writing" },
      { id: "p-about", label: "About & Timeline", group: "Pages", href: "/about" },
      { id: "p-uses", label: "Uses", group: "Pages", href: "/uses" },
      {
        id: "p-resume",
        label: "Open Resume PDF (TODO placeholder)",
        group: "Actions",
        href: SITE.resumeUrl,
        external: true,
      },
      {
        id: "p-email",
        label: `Email ${SITE.email}`,
        group: "Actions",
        href: `mailto:${SITE.email}`,
        external: true,
      },
    ];

    const projItems: PaletteItem[] = projects.map((p) => ({
      id: `proj-${p.slug}`,
      label: `${p.shortTitle} — ${p.category}`,
      group: "Projects",
      href: `/work/${p.slug}`,
    }));

    const postItems: PaletteItem[] = posts.map((post) => ({
      id: `post-${post.slug}`,
      label: post.title,
      group: "Writing",
      href: `/writing/${post.slug}`,
    }));

    return [...pages, ...projItems, ...postItems];
  }, [projects, posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const closeAll = useCallback(() => {
    setPaletteOpen(false);
    setTerminalOpen(false);
  }, []);

  const openPalette = useCallback(() => {
    setTerminalOpen(false);
    setQuery("");
    setSelectedIndex(0);
    setPaletteOpen(true);
  }, []);

  const openTerminal = useCallback(() => {
    setPaletteOpen(false);
    setTermInput("");
    setTerminalOpen(true);
  }, []);

  useEffect(() => {
    if (!paletteOpen && !terminalOpen) return;
    const lenis = getLenis();
    lenis?.stop();
    return () => {
      lenis?.start();
    };
  }, [paletteOpen, terminalOpen]);

  useEffect(() => {
    if (paletteOpen) {
      requestAnimationFrame(() => paletteInputRef.current?.focus());
    }
  }, [paletteOpen]);

  useEffect(() => {
    if (terminalOpen) {
      requestAnimationFrame(() => termInputRef.current?.focus());
    }
  }, [terminalOpen]);

  useEffect(() => {
    const onOpenEvent = () => openPalette();
    window.addEventListener("noir:open-palette", onOpenEvent);

    let typedBuffer = "";

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (paletteOpen) setPaletteOpen(false);
        else openPalette();
        return;
      }

      if (e.key === "Escape") {
        closeAll();
        return;
      }

      if (inInput) return;

      if (e.key === "~" || e.key === "`") {
        e.preventDefault();
        if (terminalOpen) setTerminalOpen(false);
        else openTerminal();
        return;
      }

      if (e.key.length === 1 && /^[a-zA-Z]$/.test(e.key)) {
        typedBuffer = (typedBuffer + e.key.toLowerCase()).slice(-4);
        if (typedBuffer === "help") {
          typedBuffer = "";
          openTerminal();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("noir:open-palette", onOpenEvent);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [paletteOpen, terminalOpen, openPalette, openTerminal, closeAll]);

  const navigateItem = (item: PaletteItem) => {
    setPaletteOpen(false);
    if (item.external) {
      window.open(item.href, "_blank", "noopener,noreferrer");
    } else {
      window.dispatchEvent(
        new CustomEvent("noir:navigate", { detail: { href: item.href } })
      );
    }
  };

  const runTerminalCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setTermLines([]);
      return;
    }

    if (cmd === "exit" || cmd === "quit") {
      setTerminalOpen(false);
      return;
    }

    const nextLines = [`$ ${cmd}`];

    switch (cmd) {
      case "help":
        nextLines.push(
          "commands: whoami | projects | skills | contact | clear | exit"
        );
        break;
      case "whoami":
        nextLines.push(`${SITE.name} — ${SITE.role}`);
        nextLines.push(`${SITE.education}`);
        nextLines.push(`window: ${SITE.window}`);
        break;
      case "projects":
        projects.forEach((p, i) => {
          nextLines.push(`${i + 1}. ${p.shortTitle} (${p.category}) -> /work/${p.slug}`);
        });
        break;
      case "skills":
        SKILL_CAST.forEach((g) => {
          nextLines.push(
            `${g.category}: ${g.items.map((i) => i.name).join(", ")}`
          );
        });
        break;
      case "contact":
        nextLines.push(`email: ${SITE.email}`);
        nextLines.push(`github: ${SITE.github}`);
        nextLines.push(`linkedin: ${SITE.linkedin}`);
        break;
      default:
        nextLines.push(`unknown command '${cmd}'. try 'help'.`);
    }

    setTermLines((prev) => [...prev.slice(-14), ...nextLines]);
  };

  return (
    <>
      {/* Command Palette (Cmd/Ctrl+K) */}
      {paletteOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#0B0A09]/80 px-4 pt-24 backdrop-blur-sm"
          onClick={() => setPaletteOpen(false)}
        >
          <div
            className="w-full max-w-xl border-y border-[#8A8174]/35 bg-[#12100E] p-4 font-mono"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[#8A8174]/20 pb-3">
              <span className="text-xs text-[#ff7a3d]">&gt;</span>
              <input
                ref={paletteInputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setSelectedIndex((i) =>
                      filtered.length ? (i + 1) % filtered.length : 0
                    );
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setSelectedIndex((i) =>
                      filtered.length
                        ? (i - 1 + filtered.length) % filtered.length
                        : 0
                    );
                  } else if (e.key === "Enter" && filtered[selectedIndex]) {
                    e.preventDefault();
                    navigateItem(filtered[selectedIndex]);
                  }
                }}
                placeholder="Jump to page, project, or post..."
                aria-label="Search commands"
                className="w-full bg-transparent text-sm text-[#f3eadc] placeholder:text-[#8A8174] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setPaletteOpen(false)}
                className="text-[11px] text-[#8A8174] hover:text-[#f3eadc]"
              >
                ESC
              </button>
            </div>

            <ul className="mt-2 max-h-72 overflow-y-auto divide-y divide-[#8A8174]/10">
              {filtered.length === 0 ? (
                <li className="py-4 text-xs text-[#8A8174]">No matches.</li>
              ) : (
                filtered.map((item, idx) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => navigateItem(item)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`flex w-full items-center justify-between px-2 py-2.5 text-left text-xs transition-colors ${
                        idx === selectedIndex
                          ? "bg-[#ff7a3d]/15 text-[#f3eadc]"
                          : "text-[#8A8174] hover:text-[#f3eadc]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-[10px] tracking-[0.16em] text-[#e8b872] uppercase">
                        {item.group}
                      </span>
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      )}

      {/* Hidden Terminal Easter Egg (~ or type 'help') */}
      {terminalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Robin terminal"
          className="fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] max-w-md border-y border-[#ff7a3d]/60 bg-[#0B0A09]/95 p-4 font-mono text-xs backdrop-blur-md"
        >
          <div className="flex items-center justify-between border-b border-[#8A8174]/20 pb-2 text-[11px] text-[#8A8174]">
            <span>robin@faridpur:~$</span>
            <button
              type="button"
              onClick={() => setTerminalOpen(false)}
              className="hover:text-[#ff7a3d]"
            >
              [close]
            </button>
          </div>

          <div className="mt-3 max-h-48 space-y-1 overflow-y-auto text-[#f3eadc]/90">
            {termLines.map((line, i) => (
              <p key={i} className="whitespace-pre-wrap break-words">
                {line}
              </p>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runTerminalCommand(termInput);
              setTermInput("");
            }}
            className="mt-3 flex items-center gap-2 border-t border-[#8A8174]/20 pt-2"
          >
            <span className="text-[#ff7a3d]">$</span>
            <input
              ref={termInputRef}
              type="text"
              value={termInput}
              onChange={(e) => setTermInput(e.target.value)}
              placeholder="whoami, projects, skills, contact..."
              aria-label="Terminal command input"
              className="w-full bg-transparent text-xs text-[#f3eadc] placeholder:text-[#8A8174] focus:outline-none"
            />
          </form>
        </div>
      )}
    </>
  );
}
