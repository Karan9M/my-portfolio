import React from "react";
import Link from "next/link";
import { Subheading } from "@/components/subheading";
import { Box } from "@/components/box";
import { IconSchool, IconCertificate } from "@tabler/icons-react";
import { DATA } from "@/data/resume";

const iconClass =
  "size-4 text-white drop-shadow-xl [filter:drop-shadow(0_1px_1px_rgba(0,0,0,0.4))]";

/** Short labels for the landing row — full degree stays in resume data */
const shortDegree: Record<string, string> = {
  "Bachelor of Engineering — Computer Science & Information Technology (Lateral Entry via Diploma)":
    "B.E. CS & IT",
  "Diploma — Computer Science": "Diploma — Computer Science",
  "SSC Boards": "SSC Boards",
};

const educationMeta: Record<
  string,
  { boxClassName: string; icon: React.ReactNode }
> = {
  "Bachelor of Engineering — Computer Science & Information Technology (Lateral Entry via Diploma)": {
    boxClassName:
      "bg-gradient-to-b from-violet-400 to-violet-600 ring-offset-violet-500",
    icon: <IconSchool className={iconClass} />,
  },
  "Diploma — Computer Science": {
    boxClassName:
      "bg-gradient-to-b from-blue-400 to-blue-600 ring-offset-blue-500",
    icon: <IconCertificate className={iconClass} />,
  },
  "SSC Boards": {
    boxClassName:
      "bg-gradient-to-b from-amber-400 to-orange-600 ring-offset-amber-500",
    icon: <IconSchool className={iconClass} />,
  },
};

const shortSchool: Record<string, string> = {
  "Shree Durga Vidhya Vihar": "Shree Durga V.V.",
};

export function EducationSection() {
  return (
    <section>
      <Subheading>Education</Subheading>
      <div className="mt-4 flex flex-col gap-6 md:gap-4">
        {DATA.education.map((edu) => {
          const meta = educationMeta[edu.degree] ?? {
            boxClassName:
              "bg-gradient-to-b from-stone-400 to-stone-600 ring-offset-stone-500",
            icon: <IconSchool className={iconClass} />,
          };
          const school = shortSchool[edu.school] ?? edu.school;
          const degree = shortDegree[edu.degree] ?? edu.degree;

          return (
            <Link
              key={edu.school + edu.degree}
              href={edu.href}
              target="_blank"
              rel="noopener noreferrer"
              title={`${edu.school} — ${edu.degree}`}
              className="portfolio-row group flex flex-col items-start gap-1 md:flex-row md:items-center md:gap-2"
            >
              <Box className={`mr-4 shrink-0 ${meta.boxClassName}`}>
                {meta.icon}
              </Box>
              <p className="text-foreground shrink-0 font-medium">{school}</p>
              <div className="hidden size-1 shrink-0 rounded-full bg-neutral-200 dark:bg-neutral-600 md:block" />
              <p className="text-foreground/70 group-hover:text-foreground min-w-0 truncate transition-colors">
                {degree}
              </p>
              <div className="hidden size-1 shrink-0 rounded-full bg-neutral-200 dark:bg-neutral-600 md:block" />
              <p className="text-foreground/40 ml-0 shrink-0 font-mono text-xs md:ml-auto">
                {edu.start} – {edu.end}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
