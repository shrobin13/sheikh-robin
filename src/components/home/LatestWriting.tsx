import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import type { PostMeta } from "@/lib/content";

export function LatestWriting({ posts }: { posts: PostMeta[] }) {
  return (
    <section
      aria-labelledby="writing-heading"
      className="mx-auto max-w-6xl px-6 py-20 md:px-10"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[#8A8174]/25 pt-8">
        <div>
          <p className="font-mono text-xs tracking-[0.24em] text-[#8A8174] uppercase">
            SCENE 03 — WRITING
          </p>
          <h2
            id="writing-heading"
            className="mt-2 font-display text-4xl md:text-5xl tracking-tight text-[#F2E9DC]"
          >
            Field Notes
          </h2>
        </div>
        <Link
          href="/writing"
          className="font-mono text-xs tracking-[0.18em] text-[#C9A66B] uppercase hover:text-[#E2552D]"
        >
          Read All →
        </Link>
      </div>

      <div className="mt-10 divide-y divide-[#8A8174]/20 border-b border-[#8A8174]/20">
        {posts.slice(0, 3).map((post, idx) => (
          <Reveal key={post.slug} delay={idx * 0.06}>
            <article className="group py-7">
              <Link
                href={`/writing/${post.slug}`}
                className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-baseline"
              >
                <div className="font-mono text-xs tracking-[0.14em] text-[#8A8174] md:col-span-3">
                  <span>{post.date}</span>
                  <span className="mx-2 text-[#8A8174]/40">·</span>
                  <span>{post.readingTime}</span>
                </div>

                <div className="md:col-span-6">
                  <h3 className="font-display text-2xl md:text-3xl text-[#F2E9DC] transition-colors group-hover:text-[#E2552D]">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 truncate text-sm text-[#8A8174]">
                    {post.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 md:col-span-3 md:justify-end">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] tracking-[0.14em] text-[#C9A66B] uppercase"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
