"use client";

import { useMemo, useState } from "react";
import { IconSearch } from "@tabler/icons-react";
import { DottedSeparator } from "@/components/dotted-separator";
import { ProjectFolio } from "@/components/projects/project-folio";
import type { ProjectItem } from "@/data/projects";
import { cn } from "@/lib/utils";

type ProjectsIndexProps = {
  projects: ProjectItem[];
};

export function ProjectsIndex({ projects }: ProjectsIndexProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.detail.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q)),
    );
  }, [projects, query]);

  return (
    <section className="mt-6 flex flex-col gap-6">
      <div className="relative">
        <label htmlFor="projects-search" className="sr-only">
          Search projects
        </label>
        <IconSearch
          className="text-foreground/40 pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
          aria-hidden
        />
        <input
          id="projects-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter by title or stack…"
          className={cn(
            "border-foreground/15 bg-white/70 text-foreground w-full rounded-md border border-dashed py-2.5 pr-3 pl-10 text-sm shadow-sm",
            "placeholder:text-foreground/40",
            "focus:border-foreground/30 focus:ring-foreground/10 focus:ring-1 focus:outline-none",
            "dark:border-white/15 dark:bg-neutral-900/50",
          )}
          autoComplete="off"
        />
      </div>

      {!filtered.length ? (
        <p className="text-foreground/70 text-sm">
          No projects match that filter.
        </p>
      ) : (
        <ul className="flex flex-col">
          {filtered.map((project, i) => (
            <li key={project.id}>
              <ProjectFolio project={project} index={i} />
              {i < filtered.length - 1 ? (
                <DottedSeparator className="my-10" />
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
