import Link from "next/link";
import { Box } from "@/components/box";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/data/projects";

export type ProjectLinkProps = Pick<
  ProjectItem,
  "title" | "description" | "href" | "boxClassName" | "icon"
> & {
  dates?: string;
  className?: string;
  showDates?: boolean;
};

export function ProjectLink({
  title,
  description,
  href,
  boxClassName,
  icon,
  dates,
  className,
  showDates = false,
}: ProjectLinkProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "portfolio-row group flex flex-col items-start gap-1 md:flex-row md:items-center md:gap-2",
        className,
      )}
    >
      <Box className={cn("mr-4", boxClassName)}>{icon}</Box>
      <p className="text-foreground shrink-0 font-medium">{title}</p>
      <div className="hidden size-1 shrink-0 rounded-full bg-neutral-200 dark:bg-neutral-600 md:block" />
      <p className="text-foreground/70 group-hover:text-foreground min-w-0 truncate transition-colors">
        {description}
      </p>
      {showDates && dates ? (
        <span className="text-foreground/40 ml-0 shrink-0 font-mono text-xs md:ml-auto">
          {dates}
        </span>
      ) : null}
    </Link>
  );
}
