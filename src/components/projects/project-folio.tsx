"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { IconArrowUpRight, IconBrandGithub } from "@tabler/icons-react";
import { Box } from "@/components/box";
import { SPRING_CONFIG } from "@/lib/motion-config";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/data/projects";

type ProjectFolioProps = {
  project: ProjectItem;
  index?: number;
};

export function ProjectFolio({ project, index = 0 }: ProjectFolioProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ ...SPRING_CONFIG, delay: Math.min(index * 0.04, 0.2) }}
      className="group/folio"
    >
      {/* Manu-style Box header */}
      <div className="flex items-start gap-3 md:items-center md:gap-2">
        <motion.div
          whileHover={{ rotate: -6, scale: 1.06 }}
          transition={{ type: "spring", stiffness: 400, damping: 18 }}
          className="shrink-0"
        >
          <Box className={project.boxClassName}>{project.icon}</Box>
        </motion.div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <h3 className="text-foreground font-medium tracking-tight">
              {project.title}
            </h3>
            <span
              className="hidden size-1 shrink-0 rounded-full bg-neutral-200 dark:bg-neutral-600 md:inline-block"
              aria-hidden
            />
            <p className="text-foreground/60 min-w-0 truncate text-sm">
              {project.description}
            </p>
            <time className="text-foreground/40 ml-0 w-full font-mono text-[11px] tracking-wide md:ml-auto md:w-auto">
              {project.dates}
            </time>
          </div>
        </div>
      </div>

      {/* Screenshot — paper frame, not a heavy card */}
      <Link
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 block outline-none focus-visible:ring-2 focus-visible:ring-neutral-400/50"
      >
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ type: "spring", stiffness: 380, damping: 28 }}
          className={cn(
            "relative overflow-hidden rounded-md",
            "border border-dashed border-foreground/15 bg-white/60 shadow-sm",
            "dark:border-white/15 dark:bg-neutral-900/40",
          )}
        >
          {/* Accent strip from Box gradient family */}
          <div
            className={cn(
              "absolute inset-x-0 top-0 z-10 h-0.5 opacity-80",
              project.boxClassName,
            )}
            aria-hidden
          />
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              sizes="(max-width: 672px) 100vw, 672px"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover/folio:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/folio:opacity-100" />
          </div>
        </motion.div>
      </Link>

      {/* Detail + stack + links */}
      <p className="text-foreground/70 mt-4 text-sm leading-relaxed">
        {project.detail}
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className={cn(
              "border-foreground/12 text-foreground/55 inline-flex items-center rounded-sm border border-dashed px-1.5 py-0.5",
              "font-mono text-[10px] tracking-wide",
              "dark:border-white/12",
            )}
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        {project.links.map((link) => {
          const isSource = link.type.toLowerCase().includes("source");
          return (
            <Link
              key={`${link.type}-${link.href}`}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/45 hover:text-primary group/link inline-flex items-center gap-1.5 font-mono text-xs transition-colors"
            >
              {isSource ? (
                <IconBrandGithub className="size-3.5" />
              ) : (
                <IconArrowUpRight className="size-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              )}
              {link.type}
            </Link>
          );
        })}
      </div>
    </motion.article>
  );
}
