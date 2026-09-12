"use client";

import React from "react";
import { Subheading } from "@/components/subheading";
import { SkillTile } from "@/components/skill-tile";
import {
  IconBrandAws,
  IconBrandDocker,
  IconBrandFramerMotion,
  IconBrandGithub,
  IconBrandGolang,
  IconBrandJavascript,
  IconBrandMongodb,
  IconBrandNextjs,
  IconBrandNodejs,
  IconBrandOpenai,
  IconBrandPython,
  IconBrandReact,
  IconBrandSupabase,
  IconBrandTailwind,
  IconBrandTypescript,
  IconBrandVercel,
  IconDatabase,
  IconSql,
} from "@tabler/icons-react";

const iconClass = "size-5";

const skills = [
  {
    name: "Next.js",
    icon: <IconBrandNextjs className={`${iconClass} text-neutral-900 dark:text-white`} />,
  },
  {
    name: "React",
    icon: <IconBrandReact className={`${iconClass} text-sky-500`} />,
  },
  {
    name: "TypeScript",
    icon: <IconBrandTypescript className={`${iconClass} text-[#3178C6]`} />,
  },
  {
    name: "JavaScript",
    icon: <IconBrandJavascript className={`${iconClass} text-[#F7DF1E]`} />,
  },
  {
    name: "Tailwind CSS",
    icon: <IconBrandTailwind className={`${iconClass} text-sky-400`} />,
  },
  {
    name: "Node.js",
    icon: <IconBrandNodejs className={`${iconClass} text-emerald-600`} />,
  },
  {
    name: "Python",
    icon: <IconBrandPython className={`${iconClass} text-[#3776AB]`} />,
  },
  {
    name: "Go",
    icon: <IconBrandGolang className={`${iconClass} text-cyan-600`} />,
  },
  {
    name: "PostgreSQL",
    icon: <IconDatabase className={`${iconClass} text-[#336791]`} />,
  },
  {
    name: "MongoDB",
    icon: <IconBrandMongodb className={`${iconClass} text-emerald-500`} />,
  },
  {
    name: "Supabase",
    icon: <IconBrandSupabase className={`${iconClass} text-emerald-600`} />,
  },
  {
    name: "SQL",
    icon: <IconSql className={`${iconClass} text-foreground/70`} />,
  },
  {
    name: "Docker",
    icon: <IconBrandDocker className={`${iconClass} text-sky-600`} />,
  },
  {
    name: "Vercel",
    icon: <IconBrandVercel className={`${iconClass} text-neutral-900 dark:text-white`} />,
  },
  {
    name: "AWS",
    icon: <IconBrandAws className={`${iconClass} text-orange-500`} />,
  },
  {
    name: "GitHub",
    icon: <IconBrandGithub className={`${iconClass} text-neutral-800 dark:text-white`} />,
  },
  {
    name: "Framer Motion",
    icon: <IconBrandFramerMotion className={`${iconClass} text-pink-500`} />,
  },
  {
    name: "OpenAI",
    icon: <IconBrandOpenai className={`${iconClass} text-foreground/80`} />,
  },
];

export function SkillsSection() {
  return (
    <section>
      <Subheading>Skills</Subheading>
      <div className="mt-5 flex flex-wrap gap-2.5">
        {skills.map((skill) => (
          <SkillTile key={skill.name} name={skill.name} icon={skill.icon} />
        ))}
      </div>
    </section>
  );
}
