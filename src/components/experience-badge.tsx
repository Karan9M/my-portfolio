"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ExperienceBadgeProps {
  label: string;
  /** Matches the company Box gradient / ring-offset */
  accentClassName: string;
}

export function ExperienceBadge({
  label,
  accentClassName,
}: ExperienceBadgeProps) {
  return (
    <motion.span
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      className={cn(
        "inline-flex cursor-default items-center rounded-md px-2 py-0.5",
        "font-mono text-[11px] font-light tracking-wide",
        "text-foreground/50 ring-1 ring-black/5",
        "shadow-none transition-[color,box-shadow,background-image] duration-200",
        "hover:text-white hover:shadow-sm hover:ring-1 hover:ring-white/20 hover:ring-inset",
        "hover:bg-gradient-to-b",
        accentClassName,
      )}
    >
      {label}
    </motion.span>
  );
}
