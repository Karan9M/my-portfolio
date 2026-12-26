import React from "react";
import Link from "next/link";
import { Subheading } from "@/components/subheading";
import { Box } from "@/components/box";
import { ExperienceBadge } from "@/components/experience-badge";
import {
  CodeBeautifyIcon,
  SpeedMvpsIcon,
  SuperkalamIcon,
} from "@/components/icons/company-icons";

const work = [
  {
    company: "Superkalam",
    href: "https://superkalam.com/",
    title: "Fullstack Research Intern",
    description:
      "Owned features across the web learning platform — learn module, leaderboards, dashboards, and current affairs for a YC-backed edtech.",
    period: "Apr 2026 – Jul 2026",
    badges: ["YC-backed", "Remote"],
    // Idle→hover gradient matches the Box (Manu settings-chip language)
    badgeAccent:
      "hover:from-blue-400 hover:to-blue-600 hover:ring-offset-1 hover:ring-offset-blue-500",
    boxClassName:
      "bg-gradient-to-b from-blue-400 to-blue-600 ring-offset-blue-500",
    icon: <SuperkalamIcon />,
  },
  {
    company: "SpeedMVPs",
    href: "https://speedmvps.com/",
    title: "Full-Stack Product Engineer",
    description:
      "Sole architect on high-complexity features. Shipped AiLeadz, MaterialMate, and MyClassGPT. Cut delivery time ~60% with AI-augmented workflows.",
    period: "Sept 2025 – Apr 2026",
    badges: ["Remote"],
    badgeAccent:
      "hover:from-emerald-400 hover:to-emerald-600 hover:ring-offset-1 hover:ring-offset-emerald-500",
    boxClassName:
      "bg-gradient-to-b from-emerald-400 to-emerald-600 ring-offset-emerald-500",
    icon: <SpeedMvpsIcon />,
  },
  {
    company: "CodeBeautify",
    href: "http://codebeautify.org/",
    title: "Software Developer Intern",
    description:
      "Optimized high-traffic developer tools (JSON Formatter, XML Viewer, SQL Beautifier) used by thousands globally, and revamped UI/UX to cut drop-off and improve task completion.",
    period: "2023 – 2024",
    badges: [] as string[],
    badgeAccent:
      "hover:from-orange-400 hover:to-orange-600 hover:ring-offset-1 hover:ring-offset-orange-500",
    boxClassName:
      "bg-gradient-to-b from-orange-400 to-orange-600 ring-offset-orange-500",
    icon: <CodeBeautifyIcon />,
  },
];

export function WorkSection() {
  return (
    <section>
      <Subheading>Experience</Subheading>

      <div className="mt-4 flex flex-col gap-6 md:gap-4">
        {work.map((job) => (
          <Link
            key={job.company}
            href={job.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col gap-2"
          >
            <div className="portfolio-row flex flex-col items-start gap-1 md:flex-row md:items-center md:gap-2">
              <Box className={`mr-4 ${job.boxClassName}`}>{job.icon}</Box>
              <p className="text-foreground shrink-0 font-medium">
                {job.company}
              </p>
              <div className="hidden size-1 shrink-0 rounded-full bg-neutral-200 dark:bg-neutral-600 md:block" />
              <p className="text-foreground/70">{job.title}</p>
              <div className="hidden size-1 shrink-0 rounded-full bg-neutral-200 dark:bg-neutral-600 md:block" />
              <p className="text-foreground/40 shrink-0 font-mono text-xs">
                {job.period}
              </p>
            </div>
            {job.badges.length > 0 && (
              <div className="ml-12 flex flex-wrap gap-2">
                {job.badges.map((badge) => (
                  <ExperienceBadge
                    key={badge}
                    label={badge}
                    accentClassName={job.badgeAccent}
                  />
                ))}
              </div>
            )}
            <p className="text-foreground/70 ml-12 text-sm leading-relaxed">
              {job.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
