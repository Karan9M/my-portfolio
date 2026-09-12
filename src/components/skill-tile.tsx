"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SPRING_CONFIG } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

interface SkillTileProps {
  name: string;
  icon: ReactNode;
  className?: string;
}

export function SkillTile({ name, icon, className }: SkillTileProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="relative"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
    >
      <button
        type="button"
        aria-label={name}
        className={cn(
          "relative flex size-11 items-center justify-center rounded-md",
          "border border-dashed border-foreground/15 bg-white/70",
          "shadow-sm outline-none transition-[border-color,box-shadow,background-color] duration-200",
          "hover:border-foreground/30 hover:bg-white hover:shadow-md",
          "focus-visible:ring-2 focus-visible:ring-neutral-400/50",
          "dark:border-white/15 dark:bg-neutral-900/60 dark:hover:bg-neutral-900",
          className,
        )}
      >
        {icon}
      </button>

      <AnimatePresence>
        {hovered && (
          <motion.div
            role="tooltip"
            initial={{ opacity: 0, y: 6, scale: 0.85, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 4, scale: 0.9, filter: "blur(6px)" }}
            transition={SPRING_CONFIG}
            className={cn(
              "pointer-events-none absolute bottom-[calc(100%+0.4rem)] left-1/2 z-20 -translate-x-1/2",
              "whitespace-nowrap rounded-md px-2 py-1",
              "bg-gradient-to-b from-stone-600 to-neutral-900 text-[11px] font-medium text-white",
              "shadow-lg ring-1 ring-white/20 ring-offset-1 ring-offset-stone-700 ring-inset",
            )}
          >
            {name}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
