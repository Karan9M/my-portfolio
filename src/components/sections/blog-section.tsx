import Link from "next/link";
import { Subheading } from "@/components/subheading";
import { BlogPostLink } from "@/components/blog/blog-post-link";

type BlogPost = {
  title: string;
  publishedAt: string;
  summary: string;
  slug: string;
};

export function BlogSection({ posts }: { posts: BlogPost[] }) {
  return (
    <section className="flex flex-col gap-4">
      <Subheading>Writing</Subheading>
      {posts.slice(0, 3).map((post) => (
        <BlogPostLink
          key={post.slug}
          title={post.title}
          slug={post.slug}
          publishedAt={post.publishedAt}
        />
      ))}
      <Link
        href="/blog"
        className="text-foreground/40 hover:text-foreground/70 font-mono text-xs transition-colors"
      >
        Read all posts →
      </Link>
    </section>
  );
}
