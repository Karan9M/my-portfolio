import { DottedSeparator } from "@/components/dotted-separator";
import { formatPostDateLong } from "@/lib/format-post-date";
import { DATA } from "@/data/resume";

export type BlogArticleFrontMatter = {
  title: string;
  publishedAt: string;
  summary?: string;
};

type BlogArticleShellProps = {
  frontMatter: BlogArticleFrontMatter;
  children: React.ReactNode;
  footer?: React.ReactNode;
};

export function BlogArticleShell({
  frontMatter,
  children,
  footer,
}: BlogArticleShellProps) {
  const dateLabel = formatPostDateLong(frontMatter.publishedAt);
  const author = DATA.name.replace(/[^\w\s.-]/g, "").trim();

  return (
    <article className="pt-2">
      <h1 className="text-primary pt-3 text-xl font-medium tracking-tight md:text-2xl">
        {frontMatter.title}
      </h1>

      {frontMatter.summary ? (
        <p className="text-foreground/70 pt-3 text-sm leading-relaxed">
          {frontMatter.summary}
        </p>
      ) : null}

      <div className="text-foreground/50 mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-xs">
        <span>{author}</span>
        <span aria-hidden className="text-foreground/30">
          ·
        </span>
        <time dateTime={frontMatter.publishedAt}>{dateLabel}</time>
      </div>

      <DottedSeparator className="my-8" />

      <div
        className="prose prose-neutral dark:prose-invert prose-headings:scroll-mt-24 prose-headings:font-medium prose-headings:tracking-tight prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-code:font-mono prose-pre:border prose-pre:border-foreground/10 max-w-none"
      >
        {children}
      </div>

      <DottedSeparator className="mt-12 mb-4" />

      {footer}
    </article>
  );
}
