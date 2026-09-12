import Link from "next/link";
import { Subheading } from "@/components/subheading";
import { ProjectLink } from "@/components/projects/project-link";
import { FEATURED_PROJECTS } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section>
      <Subheading>Projects</Subheading>
      <div className="mt-4 flex flex-col gap-6 md:gap-4">
        {FEATURED_PROJECTS.map((project) => (
          <ProjectLink
            key={project.id}
            title={project.title}
            description={project.description}
            href={project.href}
            boxClassName={project.boxClassName}
            icon={project.icon}
          />
        ))}
      </div>

      <div className="mt-6">
        <Link
          href="/projects"
          className="text-foreground/40 hover:text-foreground/70 font-mono text-xs transition-colors"
        >
          View all projects →
        </Link>
      </div>
    </section>
  );
}
