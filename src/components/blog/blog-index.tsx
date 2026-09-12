"use client";

import { useMemo, useState } from "react";
import { IconSearch } from "@tabler/icons-react";
import { BlogPostLink } from "@/components/blog/blog-post-link";
import { cn } from "@/lib/utils";

export type BlogIndexPost = {
  slug: string;
  title: string;
  publishedAt: string;
  summary?: string;
};

type BlogIndexProps = {
  posts: BlogIndexPost[];
};

export function BlogIndex({ posts }: BlogIndexProps) {
  const [query, setQuery] = useState("");

  const sorted = useMemo(
    () =>
      [...posts].sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
      ),
    [posts],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter((p) => p.title.toLowerCase().includes(q));
  }, [sorted, query]);

  return (
    <section className="mt-6 flex flex-col gap-6">
      <div className="relative">
        <label htmlFor="blog-search" className="sr-only">
          Search posts by title
        </label>
        <IconSearch
          className="text-foreground/40 pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
          aria-hidden
        />
        <input
          id="blog-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter by title…"
          className={cn(
            "border-foreground/15 bg-white/70 text-foreground w-full rounded-md border border-dashed py-2.5 pr-3 pl-10 text-sm shadow-sm",
            "placeholder:text-foreground/40",
            "focus:border-foreground/30 focus:ring-foreground/10 focus:ring-1 focus:outline-none",
            "dark:border-white/15 dark:bg-neutral-900/50",
          )}
          autoComplete="off"
        />
      </div>

      <div>
        {!filtered.length ? (
          <p className="text-foreground/70 text-sm">
            No posts match that filter.
          </p>
        ) : (
          <ul className="flex flex-col gap-4">
            {filtered.map((post) => (
              <li key={post.slug}>
                <BlogPostLink
                  title={post.title}
                  slug={post.slug}
                  publishedAt={post.publishedAt}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
