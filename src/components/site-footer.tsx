"use client";

import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import { LinkPreview } from "@/components/link-preview";

/**
 * Lobster Two "Karan" outline split into letter subpaths (absolute coords)
 * so we can stagger the draw like Manu's multi-path signature.
 */
const LETTERS: { d: string; delay: number }[] = [
  {
    // K
    delay: 0,
    d: "m 330.25396,18.712 c -1.378,-0.106 -2.862,-0.212 -4.452,-0.212 -16.112,0 -31.482,11.236 -31.482,25.546 0,8.374 5.3,12.296 13.78,12.296 -0.742,-1.272 -3.71,-4.134 -3.71,-11.872 0,-8.798 3.816,-15.052 10.6,-18.338 V 98 h 15.264 V 58.038 c 0.954,-0.212 2.332,-0.424 3.604,-0.424 6.466,0 8.268,5.3 8.268,12.932 0,4.982 -0.742,13.568 -0.742,17.49 0,8.162 3.18,11.766 10.07,11.766 2.65,0 6.042,-0.53 10.282,-1.802 -3.71,-1.378 -6.042,-4.876 -6.042,-11.766 0,-3.286 0.53,-11.554 0.53,-15.582 0,-13.038 -5.724,-17.808 -16.536,-17.808 -1.59,0 -2.226,0.106 -3.71,0.106 l 22.578,-33.92 h -9.858 l -18.444,33.602 z",
  },
  {
    // a
    delay: 0.45,
    d: "M 394.59599,45 v 5.088 c -1.802,-4.982 -6.466,-5.618 -9.964,-5.618 -14.734,0 -20.246,16.642 -20.246,29.574 0,18.444 9.752,24.592 18.656,24.592 7.526,0 11.448,-4.876 13.674,-9.752 1.484,6.042 5.194,9.752 12.614,9.752 5.724,0 15.688,-2.332 18.02,-19.61 h -4.452 c -0.424,5.3 -3.392,9.328 -7.526,9.328 -4.134,0 -5.512,-1.378 -5.512,-7.314 V 45 Z M 394.59599,79.026 c 0,6.148 -3.816,9.328 -6.89,9.328 -2.65,0 -7.844,-0.212 -7.844,-15.264 0,-9.222 2.65,-22.048 9.54,-22.048 3.498,0 4.876,2.968 5.194,4.134 z",
  },
  {
    // r
    delay: 0.9,
    d: "M 421.94409,45 v 53 h 15.264 V 57.72 c 2.226,-2.438 4.24,-4.24 6.36,-4.24 4.028,0 1.696,6.678 8.056,6.678 4.346,0 6.148,-3.18 6.148,-6.254 0,-4.452 -3.816,-9.434 -9.116,-9.434 -4.452,0 -8.374,3.392 -11.448,7.102 V 45 Z",
  },
  {
    // a
    delay: 1.35,
    d: "M 490.20803,45 v 5.088 c -1.802,-4.982 -6.466,-5.618 -9.964,-5.618 -14.734,0 -20.246,16.642 -20.246,29.574 0,18.444 9.752,24.592 18.656,24.592 7.526,0 11.448,-4.876 13.674,-9.752 1.484,6.042 5.194,9.752 12.614,9.752 5.724,0 15.688,-2.332 18.02,-19.61 h -4.452 c -0.424,5.3 -3.392,9.328 -7.526,9.328 -4.134,0 -5.512,-1.378 -5.512,-7.314 V 45 Z M 490.20803,79.026 c 0,6.148 -3.816,9.328 -6.89,9.328 -2.65,0 -7.844,-0.212 -7.844,-15.264 0,-9.222 2.65,-22.048 9.54,-22.048 3.498,0 4.876,2.968 5.194,4.134 z",
  },
  {
    // n
    delay: 1.8,
    d: "M 544.58613,65.776 c 0,3.392 -0.212,9.752 -0.212,13.568 0,10.388 3.392,19.292 13.886,19.292 6.042,0 9.328,-3.286 9.328,-10.918 -0.53,0.424 -1.59,0.636 -3.392,0.636 -4.452,0 -5.618,-3.074 -5.618,-9.01 0,-4.028 0.424,-11.024 0.424,-15.688 0,-14.31 -6.784,-19.08 -15.052,-19.08 -3.286,0 -7.738,0.848 -11.13,5.936 V 45 h -15.264 v 53 h 15.264 V 63.974 c 0.424,-5.3 2.332,-9.752 6.148,-9.752 3.604,0 5.618,3.286 5.618,11.554 z",
  },
];

function KaranSignature() {
  const ref = useRef<SVGSVGElement>(null);
  const isInView = useInView(ref, { amount: 0.5 });

  return (
    <motion.svg
      ref={ref}
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="240 10 380 115"
      className="mx-auto h-8"
      aria-label="Karan"
      role="img"
    >
      {LETTERS.map((letter, index) => (
        <motion.path
          key={index}
          d={letter.d}
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="currentColor"
          initial={false}
          animate={
            isInView
              ? { pathLength: 1, fillOpacity: 1 }
              : { pathLength: 0, fillOpacity: 0 }
          }
          transition={
            isInView
              ? {
                  // Same cadence as Manu: stroke draws, then fill settles in
                  pathLength: {
                    duration: 1.1,
                    ease: "easeInOut",
                    delay: letter.delay,
                  },
                  fillOpacity: {
                    duration: 0.55,
                    ease: "easeInOut",
                    delay: letter.delay + 0.85,
                  },
                }
              : { duration: 0 }
          }
        />
      ))}
    </motion.svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="my-8 flex flex-col items-center gap-4 pb-10">
      <KaranSignature />
      <div className="flex flex-col items-center gap-1.5">
        <div className="text-foreground/40 text-center text-sm text-balance">
          Built by yours truly. Here&apos;s the{" "}
          <LinkPreview url="https://github.com/karan9m/my-portfolio">
            code
          </LinkPreview>
          .
        </div>
        <p className="text-foreground/40 text-center text-sm text-balance">
          © {new Date().getFullYear()} Karan Mavadiya
        </p>
      </div>
    </footer>
  );
}
