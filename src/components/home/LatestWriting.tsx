import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import type { PostMeta } from "@/lib/content";

export function LatestWriting({ posts }: { posts: PostMeta[] }) {
  const featured = posts.slice(0, 3);

  return (
    <section
      aria-label="Field notes"
      className="mx-auto max-w-6xl px-6 pb-12 md:px-10"
    >
      <div className="flex items-center justify-end border-t border-[#F2E9DC]/15 pt-4 pb-5">
        <Link
          href="/writing"
          className="font-mono text-xs tracking-[0.18em] text-[#C9A66B] uppercase transition-colors hover:text-[#E2552D]"
        >
          All Writing ({posts.length}) →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {featured.map((post, idx) => (
          <Reveal key={post.slug} delay={idx * 0.08}>
            <article className="filmy-glass group relative flex h-full flex-col justify-between border-y border-[#F2E9DC]/20 px-6 py-6 transition-colors duration-300 hover:border-[#E2552D]/60">
              {/* Top sprocket-style metadata bar */}
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] tracking-[0.16em] text-[#A89F92] uppercase">
                  <span className="text-[#C9A66B] tabular-nums">
                    {String(idx + 1).padStart(2, "0")} /{" "}
                    {String(featured.length).padStart(2, "0")}
                  </span>
                  <span className="flex items-center gap-2">
                    {post.draft && (
                      <span className="border border-[#E2552D]/45 px-1.5 py-0.5 text-[10px] tracking-[0.14em] text-[#E2552D]">
                        Draft
                      </span>
                    )}
                    <span>{post.readingTime}</span>
                  </span>
                </div>

                <p className="mt-3 font-mono text-xs tracking-[0.12em] text-[#8A8174]">
                  {post.date}
                </p>

                <h3 className="mt-3 font-display text-2xl md:text-3xl leading-[1.12] tracking-tight text-[#F2E9DC] transition-colors group-hover:text-[#E2552D]">
                  <Link
                    href={`/writing/${post.slug}`}
                    className="after:absolute after:inset-0 focus-visible:outline-none"
                  >
                    {post.title}
                  </Link>
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#A89F92] line-clamp-3">
                  {post.summary}
                </p>
              </div>

              <div className="mt-6 space-y-4 border-t border-[#A89F92]/15 pt-4">
                <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] tracking-[0.12em] text-[#C9A66B] uppercase">
                  {post.tags.map((tag) => (
                    <span key={tag}>#{tag}</span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.18em] text-[#F2E9DC] uppercase border-b border-[#E2552D] pb-0.5 transition-colors group-hover:text-[#E2552D]">
                    Read Note →
                  </span>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
