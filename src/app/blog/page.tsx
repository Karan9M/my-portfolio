import { BlogIndex } from "@/components/blog/blog-index";
import { DottedSeparator } from "@/components/dotted-separator";
import { Subheading } from "@/components/subheading";
import { getBlogPosts } from "@/data/blog";
import { DATA } from "@/data/resume";

export const metadata = {
  title: "Writing",
  description: "Thoughts on building products, code, and shipping.",
  metadataBase: new URL(DATA.url),
  alternates: {
    canonical: `${DATA.url}/blog`,
  },
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  const indexPosts = posts.map((post) => ({
    slug: post.slug,
    title: post.metadata.title,
    publishedAt: post.metadata.publishedAt,
    summary: post.metadata.summary,
  }));

  return (
    <section className="pt-2">
      <Subheading>Writing</Subheading>
      <p className="text-foreground pt-4 text-base leading-relaxed">
        I occasionally write here — notes on products I&apos;m building, things
        I&apos;m learning, and whatever else belongs on this personal space.
      </p>

      <BlogIndex posts={indexPosts} />

      <DottedSeparator className="my-10" />
    </section>
  );
}
