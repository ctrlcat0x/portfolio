import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { isValidElement, type ReactNode } from "react";
import rehypeSlug from "rehype-slug";
import CodeBlock from "@/components/blog/CodeBlock";
import BlurDemo from "@/components/blog/demos/BlurDemo";
import ButtonPulseDemo from "@/components/blog/demos/ButtonPulseDemo";
import EasingDemo from "@/components/blog/demos/EasingDemo";
import PopoverDemo from "@/components/blog/demos/PopoverDemo";
import ScaleDemo from "@/components/blog/demos/ScaleDemo";
import TooltipDemo from "@/components/blog/demos/TooltipDemo";
import PreviewBlock from "@/components/blog/PreviewBlock";
import TableOfContents from "@/components/blog/TableOfContents";
import { PortfolioTransition } from "@/components/portfolio/PortfolioTransition";
import { getAllPosts, getPost } from "@/lib/posts";
import { pageMetadata } from "@/lib/site";
import { cn } from "@/lib/utils";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

function BlogPre({ children }: { children?: ReactNode }) {
  if (
    isValidElement<{ className?: string; children?: ReactNode }>(children) &&
    children.type === "code"
  ) {
    const language =
      (children.props.className ?? "").replace("language-", "") || "text";
    const code = String(children.props.children ?? "").trimEnd();
    return <CodeBlock code={code} language={language} />;
  }

  return <pre>{children}</pre>;
}

const blogProse = cn(
  "[&_h2]:mt-11 [&_h2]:mb-3 [&_h2]:scroll-mt-8 [&_h2]:text-[1.1rem] [&_h2]:leading-[1.35] [&_h2]:font-[650] [&_h2]:tracking-[-0.02em] [&_h2]:text-foreground",
  "[&_h3]:mt-7 [&_h3]:mb-2 [&_h3]:scroll-mt-8 [&_h3]:text-base [&_h3]:leading-[1.4] [&_h3]:font-[650] [&_h3]:tracking-[-0.012em] [&_h3]:text-foreground",
  "[&_p]:mb-4 [&_p]:text-[0.9375rem] [&_p]:leading-[1.78] [&_p]:tracking-[0.001em] [&_p]:text-muted",
  "[&_li]:text-[0.9375rem] [&_li]:leading-[1.78] [&_li]:tracking-[0.001em] [&_li]:text-muted",
  "[&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6",
  "[&_hr]:my-10 [&_hr]:border-t [&_hr]:border-border",
  "[&_strong]:font-[650] [&_strong]:text-foreground",
  "[&_blockquote]:my-7 [&_blockquote]:border-s-2 [&_blockquote]:border-border [&_blockquote]:ps-[1.125rem] [&_blockquote]:font-[450] [&_blockquote]:text-muted [&_blockquote]:italic",
  "[&_a]:text-foreground [&_a]:underline [&_a]:decoration-border [&_a]:underline-offset-[3px] [&_a]:transition-[text-decoration-color] [&_a]:duration-150 [&_a:hover]:decoration-foreground",
  "[&_:not(pre)>code]:rounded-[0.3em] [&_:not(pre)>code]:bg-muted-surface [&_:not(pre)>code]:px-[0.45em] [&_:not(pre)>code]:py-[0.15em] [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[0.84em] [&_:not(pre)>code]:font-[450] [&_:not(pre)>code]:text-foreground",
);

const mdxComponents = {
  pre: BlogPre,
  PreviewBlock,
  BlurDemo,
  ButtonPulseDemo,
  EasingDemo,
  PopoverDemo,
  ScaleDemo,
  TooltipDemo,
};

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) return {};

  return pageMetadata({
    title: `${post.title} | Sahil Rana`,
    description: post.description,
    path: `/blog/${slug}`,
    article: true,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  return (
    <PortfolioTransition
      name="portfolio-page"
      enter="portfolio-page"
      exit="portfolio-page"
      share="portfolio-page"
    >
      <div className="relative min-h-screen bg-[#fdfdfd]">
        <div className="mx-auto w-full max-w-2xl px-5 py-12 sm:py-16">
          <TableOfContents items={post.toc} />

          <header className="mb-12 flex items-center justify-center">
            <Image
              src="/hero.gif"
              alt=""
              width={80}
              height={80}
              unoptimized
              priority
              className="size-20 rounded-full object-cover"
            />
          </header>

          <main id="main-content" className="mt-10">
            <article>
              <header>
                <h1 className="text-[1.5rem] leading-[1.15] font-[650] tracking-[-0.025em] text-foreground sm:text-[1.875rem]">
                  {post.title}
                </h1>
                <time className="mt-2 block text-[0.9rem] font-medium tracking-[0.005em] text-muted">
                  {post.date}
                </time>
                <p className="mt-4 max-w-[52ch] text-base leading-[1.65] text-muted sm:text-[1.08rem]">
                  {post.description}
                </p>
              </header>
              <div className={cn("mt-12", blogProse)}>
                <MDXRemote
                  source={post.content}
                  components={mdxComponents}
                  options={{ mdxOptions: { rehypePlugins: [rehypeSlug] } }}
                />
              </div>
            </article>
          </main>
        </div>
      </div>
    </PortfolioTransition>
  );
}
