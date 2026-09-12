import type { ReactNode } from "react";
import type { StaticImageData } from "next/image";
import {
  IconBrain,
  IconBriefcase,
  IconBuildingSkyscraper,
  IconCloud,
  IconCode,
  IconFileCv,
  IconLayoutDashboard,
  IconNotebook,
  IconNotes,
  IconSchool,
} from "@tabler/icons-react";
import AiLeadMac from "../../public/images/ailead-mac.png";
import MMateMac from "../../public/images/mmate-mac.png";
import MyClassMac from "../../public/images/myclass-mac.png";
import SwiftMac from "../../public/images/swiftui-mac.png";
import DrJobMac from "../../public/images/drjob-mac.png";
import ResumeMac from "../../public/images/resume-mac.png";
import SmartMac from "../../public/images/smart-mac.png";

const iconClass =
  "size-4 text-white drop-shadow-xl [filter:drop-shadow(0_1px_1px_rgba(0,0,0,0.4))]";

export type ProjectLinkItem = {
  type: string;
  href: string;
};

export type ProjectItem = {
  id: string;
  title: string;
  /** One-line blurb for landing rows */
  description: string;
  /** Fuller copy for /projects folios */
  detail: string;
  href: string;
  dates: string;
  technologies: string[];
  boxClassName: string;
  icon: ReactNode;
  image: string | StaticImageData;
  links: ProjectLinkItem[];
  featured?: boolean;
};

/** Shared catalog — landing uses short blurbs; /projects uses full folios. */
export const PROJECTS: ProjectItem[] = [
  {
    id: "aileadz",
    title: "AiLeadz",
    description: "B2B lead-gen — 250M+ contacts, AI scoring.",
    detail:
      "Live B2B lead-gen SaaS with 250M+ verified contacts, AI lead scoring, automated cold-email campaigns, and real-time analytics. Featured on 47+ platforms (4.9/5). Built end-to-end as sole engineer.",
    href: "https://www.aileadz.io/",
    dates: "Sept 2024 – Present",
    technologies: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "OpenAI",
      "Tailwind",
    ],
    boxClassName:
      "bg-gradient-to-b from-blue-400 to-blue-600 ring-offset-blue-500",
    icon: <IconBrain className={iconClass} />,
    image: AiLeadMac,
    links: [{ type: "Website", href: "https://www.aileadz.io/" }],
    featured: true,
  },
  {
    id: "materialmate",
    title: "MaterialMate",
    description: "AI construction estimator with vision models.",
    detail:
      "AI construction estimator with Qwen2.5-VL vision, an AS/NZS 3500 plumbing rules engine, and a PostgreSQL SKU matcher — ~10–15% accuracy delta vs licensed plumber benchmarks.",
    href: "https://speedmvps.com/",
    dates: "2025 – Present",
    technologies: [
      "Python",
      "FastAPI",
      "Next.js",
      "Supabase",
      "PostgreSQL",
      "OpenRouter",
      "Qwen2.5-VL",
    ],
    boxClassName:
      "bg-gradient-to-b from-orange-400 to-orange-600 ring-offset-orange-500",
    icon: <IconBuildingSkyscraper className={iconClass} />,
    image: MMateMac,
    links: [{ type: "Website", href: "https://speedmvps.com/" }],
    featured: true,
  },
  {
    id: "myclassgpt",
    title: "MyClassGPT",
    description: "LLM EdTech with RAG — answers in <1.5s.",
    detail:
      "LLM-driven EdTech for NEP-aligned, region-specific learning in India. Designed the RAG pipeline that serves contextual answers with citations in under 1.5 seconds.",
    href: "https://www.myclassgpt.com/",
    dates: "2024 – Present",
    technologies: [
      "Next.js",
      "TypeScript",
      "OpenAI",
      "RAG",
      "Vector Search",
      "Supabase",
    ],
    boxClassName:
      "bg-gradient-to-b from-emerald-400 to-emerald-600 ring-offset-emerald-500",
    icon: <IconSchool className={iconClass} />,
    image: MyClassMac,
    links: [{ type: "Website", href: "https://www.myclassgpt.com/" }],
    featured: true,
  },
  {
    id: "swiftui",
    title: "SwiftUI",
    description: "100+ React/Next.js components with motion.",
    detail:
      "100+ production-ready React/Next.js components with dark/light theming, WCAG accessibility, tree-shaking, plus GSAP and Framer Motion for micro-animations and page transitions.",
    href: "https://swiftui.vercel.app/",
    dates: "Mar 2025 – Ongoing",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind",
      "Framer Motion",
      "GSAP",
      "shadcn/ui",
    ],
    boxClassName:
      "bg-gradient-to-b from-violet-400 to-violet-600 ring-offset-violet-500",
    icon: <IconCode className={iconClass} />,
    image: SwiftMac,
    links: [
      { type: "Website", href: "https://swiftui.vercel.app/" },
      { type: "Source", href: "https://github.com/karan9m/" },
    ],
    featured: true,
  },
  {
    id: "drjob",
    title: "Dr.Job",
    description: "Job portal connecting seekers and employers.",
    detail:
      "Job portal connecting seekers with employers — listings, applications, and recruitment flows with auth and a polished UI.",
    href: "https://www.dr-job.vercel.app/",
    dates: "Jan 2025 – Feb 2025",
    technologies: [
      "Next.js",
      "TypeScript",
      "NextAuth",
      "shadcn/ui",
      "Framer Motion",
      "ImageKit",
    ],
    boxClassName:
      "bg-gradient-to-b from-sky-400 to-sky-600 ring-offset-sky-500",
    icon: <IconBriefcase className={iconClass} />,
    image: DrJobMac,
    links: [
      { type: "Website", href: "https://www.dr-job.vercel.app/" },
      { type: "Source", href: "https://github.com/karan9m/dr.job" },
    ],
  },
  {
    id: "resumind",
    title: "Resumind",
    description: "AI resume analyzer and dynamic CV builder.",
    detail:
      "AI-powered resume analyzer and dynamic CV builder — review, feedback, and interactive editing to help people ship stronger applications.",
    href: "https://resumindd.vercel.app/",
    dates: "May 2023 – Sept 2023",
    technologies: ["Node.js", "Express", "MongoDB", "JavaScript", "Regex"],
    boxClassName:
      "bg-gradient-to-b from-rose-400 to-rose-600 ring-offset-rose-500",
    icon: <IconFileCv className={iconClass} />,
    image: ResumeMac,
    links: [
      { type: "Website", href: "https://resumindd.vercel.app/" },
      { type: "Source", href: "https://github.com/karan9m/resumind" },
    ],
  },
  {
    id: "smartnotes",
    title: "SmartNotes",
    description: "Realtime notes with GPT summaries & search.",
    detail:
      "Collaborative note-taking with realtime multi-user editing, GPT summarization, vector semantic search, and hierarchical tags — powered by Convex as a reactive backend.",
    href: "https://smrtnotes.vercel.app/",
    dates: "Apr 2024 – Sept 2024",
    technologies: ["Next.js", "TypeScript", "Convex", "OpenAI", "Tailwind"],
    boxClassName:
      "bg-gradient-to-b from-amber-400 to-amber-600 ring-offset-amber-500",
    icon: <IconNotes className={iconClass} />,
    image: SmartMac,
    links: [
      { type: "Website", href: "https://smrtnotes.vercel.app/" },
      { type: "Source", href: "https://github.com/karan9m/smartnotes" },
    ],
  },
  {
    id: "noteforge",
    title: "NoteForge",
    description: "Dev-focused notes for snippets and workflows.",
    detail:
      "Note-taking for developers — document code, save snippets, and organize technical knowledge with a clean interface for search and reference.",
    href: "https://noteforgee.vercel.app/",
    dates: "Sept 2024 – Oct 2024",
    technologies: ["React", "Vite", "CSS"],
    boxClassName:
      "bg-gradient-to-b from-teal-400 to-teal-600 ring-offset-teal-500",
    icon: <IconNotebook className={iconClass} />,
    image: "/images/note-mac.png",
    links: [
      { type: "Website", href: "https://noteforgee.vercel.app/" },
      { type: "Source", href: "https://github.com/karan9m/noteforge" },
    ],
  },
  {
    id: "klimate",
    title: "Klimate",
    description: "Weather app with a coffee-shop retro vibe.",
    detail:
      "Modern weather app with realtime updates and a futuristic / coffee-shop retro visual language — interactive menu, informative and a little playful.",
    href: "https://kilimate.vercel.app/",
    dates: "Sept 2024 – Oct 2024",
    technologies: ["React", "Tailwind", "Framer Motion"],
    boxClassName:
      "bg-gradient-to-b from-cyan-400 to-cyan-700 ring-offset-cyan-500",
    icon: <IconCloud className={iconClass} />,
    image: "/images/kilimate-mac.png",
    links: [
      { type: "Website", href: "https://kilimate.vercel.app/" },
      { type: "Source", href: "https://github.com/Karan9M/Kilimate" },
    ],
  },
  {
    id: "lightsaas",
    title: "LightSaaS",
    description: "SaaS landing with 3D carousel & music.",
    detail:
      "Visually engaging SaaS landing with an interactive 3D carousel for images and video, plus an integrated music player for a more immersive first impression.",
    href: "https://light-saas-alpha.vercel.app/",
    dates: "Dec 2024 – Jan 2025",
    technologies: ["Next.js", "CSS 3D", "SoundCloud API", "Vercel"],
    boxClassName:
      "bg-gradient-to-b from-fuchsia-400 to-fuchsia-600 ring-offset-fuchsia-500",
    icon: <IconLayoutDashboard className={iconClass} />,
    image: "/images/light-saas-mac.png",
    links: [
      { type: "Website", href: "https://light-saas-alpha.vercel.app/" },
      { type: "Source", href: "https://github.com/Karan9M/LightSaaS" },
    ],
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
