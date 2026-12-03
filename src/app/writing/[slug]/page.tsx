import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ProgressBar } from "@/components/case/ProgressBar";
import { CodeBlock } from "@/components/writing/CodeBlock";
import { getAllPosts, getPostBySlug } from "@/lib/content";

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.meta.title,
    description: post.meta.summary,
  };
}

const mdxComponents = {
  h2: ({ children }: { children: React.ReactNode }) => (
    <h2 className="mt-12 border-t border-[#8A8174]/20 pt-6 font-display text-3xl text-[#f3eadc]">
      {children}
    </h2>
  ),
  p: ({ children }: { children: React.ReactNode }) => (
    <p className="mt-4 text-base leading-relaxed text-[#f3eadc]/85">
      {children}
    </p>
  ),
  ol: ({ children }: { children: React.ReactNode }) => (
    <ol className="mt-4 list-decimal space-y-2 pl-6 text-base leading-relaxed text-[#f3eadc]/85">
      {children}
    </ol>
  ),
  ul: ({ children }: { children: React.ReactNode }) => (
    <ul className="mt-4 space-y-2 border-l border-[#ff7a3d]/50 pl-5 text-base leading-relaxed text-[#f3eadc]/85">
      {children}
    </ul>
  ),
  strong: ({ children }: { children: React.ReactNode }) => (
    <strong className="font-medium text-[#f3eadc]">{children}</strong>
  ),
  em: ({ children }: { children: React.ReactNode }) => (
    <em className="italic text-[#e8b872]">{children}</em>
  ),
  code: ({ children }: { children: React.ReactNode }) => (
    <code className="bg-[#181512] px-1.5 py-0.5 font-mono text-xs text-[#e8b872]">
      {children}
    </code>
  ),
  pre: ({ children }: { children: React.ReactNode }) => {
    const child = children as React.ReactElement<{
      children?: string;
      className?: string;
    }>;
    const rawCode =
      typeof child?.props?.children === "string" ? child.props.children : "";
    const langMatch = child?.props?.className?.match(/language-(\w+)/);
    const lang = langMatch?.[1] ?? "typescript";
    return <CodeBlock code={rawCode} lang={lang} />;
  },
};

export default async function WritingPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <ProgressBar />
      <article className="mx-auto max-w-3xl px-6 py-16 md:px-10 md:py-24">
        <header className="border-b border-[#8A8174]/25 pb-10">
          <Link
            href="/writing"
            className="font-mono text-xs tracking-[0.18em] text-[#8A8174] uppercase transition-colors hover:text-[#ff7a3d]"
          >
            ← Back to Writing
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.16em] text-[#8A8174]">
            <span>{post.meta.date}</span>
            <span>·</span>
            <span>{post.meta.readingTime}</span>
            {post.meta.draft && (
              <>
                <span>·</span>
                <span className="text-[#ff7a3d]">PLACEHOLDER DRAFT</span>
              </>
            )}
          </div>

          <h1 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#f3eadc]">
            {post.meta.title}
          </h1>

          <div className="mt-5 flex flex-wrap gap-3">
            {post.meta.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[11px] tracking-[0.14em] text-[#e8b872] uppercase"
              >
                #{tag}
              </span>
            ))}
          </div>
        </header>

        <div className="mt-8">
          <MDXRemote source={post.content} components={mdxComponents} />
        </div>
      </article>
    </>
  );
}
