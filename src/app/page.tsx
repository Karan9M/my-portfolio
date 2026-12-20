import { DottedSeparator } from "@/components/dotted-separator";
import { HomeCard } from "@/components/hanging-card/home-card";
import { HeroAbout } from "@/components/sections/hero-about";
import { WorkSection } from "@/components/sections/work-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { BlogSection } from "@/components/sections/blog-section";
import { ConnectSection } from "@/components/sections/connect-section";
import { EducationSection } from "@/components/sections/education-section";
import { PersonSchema } from "@/components/schema/person-schema";
import { GithubContributionsDynamic } from "@/components/github-contributions-dynamic";
import { Subheading } from "@/components/subheading";
import { SiteFooter } from "@/components/site-footer";
import { getBlogPosts } from "@/data/blog";
import { DATA } from "@/data/resume";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: DATA.name,
  description: DATA.summary,
  openGraph: {
    title: DATA.name,
    description: DATA.summary,
    url: DATA.url,
    siteName: DATA.name,
    images: [
      {
        url: "https://karan9.tech/portfolio.png",
        width: 1200,
        height: 630,
        alt: `${DATA.name}'s Portfolio`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: DATA.name,
    description: DATA.summary,
    creator: "@karandotcom",
    images: ["https://karan9.tech/portfolio.png"],
  },
};

export default async function Page() {
  // Load blog posts — sorted newest first
  const allPosts = await getBlogPosts();
  const posts = allPosts
    .map((p) => ({
      title: p.metadata.title,
      publishedAt: p.metadata.publishedAt,
      summary: p.metadata.summary,
      slug: p.slug,
    }))
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );

  return (
    <>
      <PersonSchema />
      <HomeCard />

      {/* About / Hero */}
      <HeroAbout />

      <DottedSeparator className="my-10" />

      {/* Work Experience */}
      <WorkSection />

      <DottedSeparator className="my-10" />

      {/* Skills */}
      <SkillsSection />

      <DottedSeparator className="my-10" />

      {/* Projects */}
      <ProjectsSection />

      <DottedSeparator className="my-10" />

      {/* Blog */}
      <BlogSection posts={posts} />

      <DottedSeparator className="my-10" />

      {/* GitHub Contributions */}
      <section>
        <Subheading>Contributions</Subheading>
        <GithubContributionsDynamic />
      </section>

      <DottedSeparator className="my-10" />

      {/* Education */}
      <EducationSection />

      <DottedSeparator className="my-10" />

      {/* Connect / Socials */}
      <ConnectSection />

      <DottedSeparator className="my-10" />

      <SiteFooter />
    </>
  );
}
