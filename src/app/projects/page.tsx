import { DottedSeparator } from "@/components/dotted-separator";
import { ProjectsIndex } from "@/components/projects/projects-index";
import { Subheading } from "@/components/subheading";
import { PROJECTS } from "@/data/projects";
import { DATA } from "@/data/resume";

export const metadata = {
  title: "Projects",
  description: "Products and experiments I've shipped — SaaS, AI tools, and UI.",
  metadataBase: new URL(DATA.url),
  alternates: {
    canonical: `${DATA.url}/projects`,
  },
};

export default function ProjectsPage() {
  return (
    <section className="pt-2">
      <Subheading>Projects</Subheading>
      <p className="text-foreground pt-4 text-base leading-relaxed">
        Things I&apos;ve built and shipped — B2B SaaS, AI tools, and a few
        experiments along the way. Each one has a story, a stack, and a live
        link.
      </p>

      <ProjectsIndex projects={PROJECTS} />

      <DottedSeparator className="my-10" />
    </section>
  );
}
