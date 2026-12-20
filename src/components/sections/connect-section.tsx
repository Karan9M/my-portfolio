"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  IconBrandGithubFilled,
  IconBrandLinkedinFilled,
  IconBrandXFilled,
  IconFileCvFilled,
  IconMailFilled,
} from "@tabler/icons-react";
import { Subheading } from "@/components/subheading";
import { Box } from "@/components/box";
import { SPRING_CONFIG } from "@/lib/motion-config";
import { cn } from "@/lib/utils";
import { DATA } from "@/data/resume";

const EMAIL = DATA.contact.email;

type ConnectItem =
  | {
      title: string;
      description: string;
      type: "link";
      href: string;
      boxClassName: string;
      icon: React.ReactNode;
    }
  | {
      title: string;
      description: string;
      type: "copyEmail";
      email: string;
      boxClassName: string;
      icon: React.ReactNode;
    };

const iconClass =
  "size-4 text-white drop-shadow-xl [filter:drop-shadow(0_1px_1px_rgba(0,0,0,0.4))]";

const items: ConnectItem[] = [
  {
    title: "GitHub",
    description: "Code, experiments, and what I'm shipping.",
    type: "link",
    href: DATA.contact.social.GitHub.url,
    boxClassName:
      "bg-gradient-to-b from-neutral-500 to-neutral-800 ring-offset-neutral-600",
    icon: <IconBrandGithubFilled className={iconClass} />,
  },
  {
    title: "LinkedIn",
    description: "Work history and professional updates.",
    type: "link",
    href: DATA.contact.social.LinkedIn.url,
    boxClassName:
      "bg-gradient-to-b from-sky-400 to-blue-700 ring-offset-sky-500",
    icon: <IconBrandLinkedinFilled className={iconClass} />,
  },
  {
    title: "X / Twitter",
    description: "Thoughts, builds, and random takes.",
    type: "link",
    href: DATA.contact.social.X.url,
    boxClassName:
      "bg-gradient-to-b from-stone-500 to-neutral-900 ring-offset-stone-600",
    icon: <IconBrandXFilled className={iconClass} />,
  },
  {
    title: "Email me",
    description: "Copy my email — let's talk products & builds.",
    type: "copyEmail",
    email: EMAIL,
    boxClassName:
      "bg-gradient-to-b from-emerald-400 to-emerald-600 ring-offset-emerald-500",
    icon: <IconMailFilled className={iconClass} />,
  },
  {
    title: "Resume",
    description: "Full PDF — experience, skills, and projects.",
    type: "link",
    href: "/resume/Karan_Mavadiya_Product_Engineer.pdf",
    boxClassName:
      "bg-gradient-to-b from-orange-400 to-orange-600 ring-offset-orange-500",
    icon: <IconFileCvFilled className={iconClass} />,
  },
];

const rowClass =
  "portfolio-row group flex w-full flex-col items-start gap-1 text-left md:flex-row md:items-center md:gap-2";

export function ConnectSection() {
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCopyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch (error) {
      console.error("Failed to copy email", error);
    }
  };

  const toast = (
    <AnimatePresence mode="wait">
      {copied ? <CopyEmailToast key="copy-email-toast" /> : null}
    </AnimatePresence>
  );

  return (
    <section>
      <Subheading>Connect</Subheading>
      {mounted ? createPortal(toast, document.body) : null}

      <div className="mt-6 flex flex-col gap-6 md:gap-4">
        {items.map((item) => {
          if (item.type === "copyEmail") {
            return (
              <motion.button
                key={item.title}
                type="button"
                onClick={() => handleCopyEmail(item.email)}
                whileTap={{ scale: 0.985 }}
                transition={{ type: "spring", stiffness: 420, damping: 28 }}
                className={cn(rowClass, "cursor-pointer")}
              >
                <motion.span
                  whileHover={{ y: -2, rotate: -3 }}
                  transition={{ type: "spring", stiffness: 400, damping: 22 }}
                  className="inline-flex"
                >
                  <Box className={item.boxClassName}>{item.icon}</Box>
                </motion.span>
                <p className="text-foreground shrink-0 font-medium">
                  {item.title}
                </p>
                <div className="hidden size-1 rounded-full bg-neutral-200 dark:bg-neutral-600 md:block" />
                <p className="text-foreground/70 group-hover:text-foreground transition-colors">
                  {item.description}
                </p>
              </motion.button>
            );
          }

          return (
            <motion.div key={item.title} whileTap={{ scale: 0.985 }}>
              <Link
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={rowClass}
              >
                <motion.span
                  whileHover={{ y: -2, rotate: -3 }}
                  transition={{ type: "spring", stiffness: 400, damping: 22 }}
                  className="inline-flex"
                >
                  <Box className={item.boxClassName}>{item.icon}</Box>
                </motion.span>
                <p className="text-foreground shrink-0 font-medium">
                  {item.title}
                </p>
                <div className="hidden size-1 rounded-full bg-neutral-200 dark:bg-neutral-600 md:block" />
                <p className="text-foreground/70 group-hover:text-foreground transition-colors">
                  {item.description}
                </p>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function CopyEmailToast() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
      transition={SPRING_CONFIG}
      className="pointer-events-none fixed inset-x-0 bottom-20 z-[200] mx-auto flex w-fit items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-blue-400 to-blue-600 p-4 text-center text-white shadow-lg ring-1 shadow-black/10 ring-white/50 ring-offset-2 ring-offset-blue-500 ring-inset"
    >
      <FlappingEmailIcon /> Email Copied to clipboard
    </motion.div>
  );
}

function FlappingEmailIcon() {
  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="size-4"
      style={{ perspective: 400 }}
      initial={{ scale: 0.8 }}
      animate={{ scale: [0.8, 1, 1.2, 1] }}
      transition={{ duration: 0.3, delay: 0.5 }}
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M22 7.535v9.465a3 3 0 0 1 -2.824 2.995l-.176 .005h-14a3 3 0 0 1 -2.995 -2.824l-.005 -.176v-9.465l9.445 6.297l.116 .066a1 1 0 0 0 .878 0l.116 -.066l9.445 -6.297z" />
      <motion.path
        initial={{ rotateX: 40 }}
        animate={{ rotateX: [40, 0, 40] }}
        style={{ transformOrigin: "top" }}
        transition={{
          duration: 0.5,
          repeat: Infinity,
          repeatType: "loop",
        }}
        d="M19 4c1.08 0 2.027 .57 2.555 1.427l-9.555 6.37l-9.555 -6.37a2.999 2.999 0 0 1 2.354 -1.42l.201 -.007h14z"
      />
    </motion.svg>
  );
}
