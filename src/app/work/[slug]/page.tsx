import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Architecture } from "@/components/case/Architecture";
import { CaseHero } from "@/components/case/CaseHero";
import { ProgressBar } from "@/components/case/ProgressBar";
import { Reveal } from "@/components/motion/Reveal";
import { getAllProjects, getProjectBySlug } from "@/lib/content";

export async function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getProjectBySlug(slug);
  if (!entry) return { title: "Project Not Found" };

  return {
    title: entry.meta.shortTitle,
    description: entry.meta.outcome,
  };
}

const mdxComponents = {
  h2: ({ children }: { children: React.ReactNode }) => (
    <Reveal>
      <h2 className="mt-14 border-t border-[#8A8174]/20 pt-8 font-display text-3xl md:text-4xl tracking-tight text-[#F2E9DC]">
        {children}
      </h2>
    </Reveal>
  ),
  p: ({ children }: { children: React.ReactNode }) => (
    <Reveal>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#F2E9DC]/85">
        {children}
      </p>
    </Reveal>
  ),
  ul: ({ children }: { children: React.ReactNode }) => (
    <Reveal>
      <ul className="mt-4 max-w-3xl space-y-3 border-l border-[#E2552D]/50 pl-5 text-base leading-relaxed text-[#F2E9DC]/85">
        {children}
      </ul>
    </Reveal>
  ),
  li: ({ children }: { children: React.ReactNode }) => <li>{children}</li>,
  strong: ({ children }: { children: React.ReactNode }) => (
    <strong className="font-medium text-[#F2E9DC]">{children}</strong>
  ),
  code: ({ children }: { children: React.ReactNode }) => (
    <code className="bg-[#181512] px-1.5 py-0.5 font-mono text-xs text-[#C9A66B]">
      {children}
    </code>
  ),
};

function LinkRow({ label, url }: { label: string; url?: string }) {
  const isTodo = !url || url === "TODO";

  return (
    <div className="flex items-baseline justify-between border-b border-[#8A8174]/20 py-4">
      <span className="font-mono text-xs tracking-[0.16em] text-[#8A8174] uppercase">
        {label}
      </span>
      {isTodo ? (
        <span className="font-mono text-xs text-[#E2552D]">TODO</span>
      ) : (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs tracking-[0.14em] text-[#F2E9DC] uppercase border-b border-[#E2552D] pb-0.5 hover:text-[#E2552D]"
        >
          Open Link ↗
        </a>
      )}
    </div>
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getProjectBySlug(slug);
  if (!entry) notFound();

  const { meta, content } = entry;

  // Split MDX around "## Key Decisions" so Architecture sits at section 4
  const splitMarker = "## Key Decisions";
  const markerIndex = content.indexOf(splitMarker);
  const firstHalf =
    markerIndex >= 0 ? content.slice(0, markerIndex) : content;
  const secondHalf = markerIndex >= 0 ? content.slice(markerIndex) : "";

  return (
    <>
      <ProgressBar />
      <article className="mx-auto max-w-5xl px-6 py-16 md:px-10 md:py-24">
        {/* 1. Hero */}
        <CaseHero project={meta} />

        {/* 2. Problem & Audience + 3. What I Personally Built */}
        <div className="mt-6">
          <MDXRemote source={firstHalf} components={mdxComponents} />
        </div>

        {/* 4. Architecture Diagrams */}
        <Reveal>
          <Architecture slug={meta.slug} />
        </Reveal>

        {/* 5. Key Decisions & Trade-offs + 6. Challenges & What I'd Improve */}
        {secondHalf && (
          <div className="mt-6">
            <MDXRemote source={secondHalf} components={mdxComponents} />
          </div>
        )}

        {/* 7. Screenshots or Demo Video (placeholder) */}
        <Reveal>
          <section className="mt-16 border-t border-[#8A8174]/20 pt-8">
            <p className="font-mono text-xs tracking-[0.2em] text-[#8A8174] uppercase">
              MEDIA &amp; DEMO
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl text-[#F2E9DC]">
              Screenshots &amp; Walkthrough
            </h2>
            <div className="mt-6 border-y border-[#8A8174]/25 bg-[#12100E] px-6 py-12 text-center">
              <p className="font-mono text-xs tracking-[0.18em] text-[#C9A66B] uppercase">
                TODO: Add {meta.shortTitle} screenshots or demo video
              </p>
              <p className="mt-2 text-sm text-[#8A8174]">
                Placeholder frame reserved for annotated captures and API demo
                recording.
              </p>
            </div>
          </section>
        </Reveal>

        {/* 8. Links */}
        <Reveal>
          <section className="mt-16 border-t border-[#8A8174]/20 pt-8">
            <p className="font-mono text-xs tracking-[0.2em] text-[#8A8174] uppercase">
              EXTERNAL REELS
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl text-[#F2E9DC]">
              Project Links
            </h2>
            <div className="mt-6 border-t border-[#8A8174]/20">
              <LinkRow label="GitHub Repository" url={meta.githubUrl} />
              <LinkRow label="Live Demo" url={meta.liveUrl} />
              <LinkRow label="API Docs / Swagger" url={meta.docsUrl} />
            </div>
          </section>
        </Reveal>
      </article>
    </>
  );
}
