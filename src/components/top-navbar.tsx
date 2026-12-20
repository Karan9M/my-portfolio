"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { X } from "lucide-react";
import { GENERAL_VARIANT, SPRING_CONFIG } from "@/lib/motion-config";

const PROFILE_SRC = "/profile-pic.jpeg";
const AVATAR_LAYOUT_ID = "profile-avatar";

export default function TopNavbar() {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [expanded]);

  return (
    <LayoutGroup id="profile-avatar-group">
      <div className="site-heading mx-auto flex max-w-2xl items-center gap-3 px-4 pt-6 pb-4 md:pt-10">
        <motion.div
          variants={GENERAL_VARIANT}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={SPRING_CONFIG}
          className="size-8"
        >
          {!expanded ? (
            <motion.button
              type="button"
              layoutId={AVATAR_LAYOUT_ID}
              onClick={() => setExpanded(true)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.92 }}
              transition={SPRING_CONFIG}
              style={{ borderRadius: 6 }}
              className="relative block size-8 cursor-pointer overflow-hidden p-0 shadow-md outline-none focus-visible:ring-2 focus-visible:ring-neutral-400/60"
              aria-label="Expand profile photo"
            >
              <Image
                src={PROFILE_SRC}
                alt="Karan Mavadiya"
                fill
                sizes="32px"
                className="object-cover object-[center_15%]"
                priority
              />
            </motion.button>
          ) : (
            <div className="size-8" aria-hidden />
          )}
        </motion.div>
        <h1 className="text-foreground text-xl font-medium tracking-tight md:text-2xl">
          Karan Mavadiya{" "}
          <span className="text-foreground/40 font-normal text-base">—</span>{" "}
          <span className="text-foreground/50 font-normal text-base italic">
            Full-Stack Engineer
          </span>
        </h1>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.button
            key="profile-backdrop"
            type="button"
            aria-label="Close profile photo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={() => setExpanded(false)}
            className="fixed inset-0 z-50 cursor-default bg-black/45 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {expanded && (
          <motion.button
            key="profile-close"
            type="button"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onClick={() => setExpanded(false)}
            className="fixed top-5 right-5 z-[60] grid size-9 place-items-center rounded-full bg-white/90 p-0 leading-none text-neutral-800 shadow-lg ring-1 ring-black/5 backdrop-blur-sm transition-colors hover:bg-white dark:bg-neutral-800/90 dark:text-neutral-100 dark:ring-white/10"
            aria-label="Close profile photo"
          >
            <X className="block size-4 shrink-0" strokeWidth={2} aria-hidden />
          </motion.button>
        )}
      </AnimatePresence>

      {expanded && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-6">
          <motion.button
            type="button"
            layoutId={AVATAR_LAYOUT_ID}
            onClick={() => setExpanded(false)}
            transition={SPRING_CONFIG}
            style={{ borderRadius: 16 }}
            className="pointer-events-auto relative size-64 cursor-zoom-out overflow-hidden shadow-2xl outline-none sm:size-80"
            aria-label="Close profile photo"
          >
            <Image
              src={PROFILE_SRC}
              alt="Karan Mavadiya"
              fill
              sizes="320px"
              className="object-cover object-[center_18%]"
              priority
            />
          </motion.button>
        </div>
      )}
    </LayoutGroup>
  );
}
