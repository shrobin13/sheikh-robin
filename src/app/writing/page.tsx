import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { getAllPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Engineering notes on RBAC, JWT session hygiene, PostgreSQL, and dynamic programming.",
};

export default function WritingPage() {
  const posts = getAllPosts();

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-[0.24em] text-[#8A8174] uppercase">
            SCENE 03 — DISPATCHES
          </p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl tracking-tight text-[#f3eadc]">
            Writing
          </h1>
        </div>
        <Link
          href="/rss.xml"
          className="font-mono text-xs tracking-[0.18em] text-[#e8b872] uppercase border-b border-[#e8b872]/40 pb-1 hover:border-[#ff7a3d] hover:text-[#ff7a3d]"
        >
          RSS Feed ↗
        </Link>
      </div>

      <p className="mt-4 max-w-2xl text-base text-[#8A8174]">
        Field notes from building TypeScript backends, multi-role auth, and
        solving algorithmic problems in C++.
      </p>

      <div className="mt-12 divide-y divide-[#8A8174]/20 border-y border-[#8A8174]/20">
        {posts.map((post, idx) => (
          <Reveal key={post.slug} delay={idx * 0.05}>
            <article className="group py-8">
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
                  <h2 className="font-display text-3xl text-[#f3eadc] transition-colors group-hover:text-[#ff7a3d]">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#8A8174]">{post.summary}</p>
                </div>

                <div className="flex flex-wrap gap-2 md:col-span-3 md:justify-end">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] tracking-[0.14em] text-[#e8b872] uppercase"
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
