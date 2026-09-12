"use client";

import React, { useCallback, useEffect, useState, useRef } from "react";
import { ActivityCalendar } from "react-activity-calendar";
import { useTheme } from "next-themes";

export function GithubContributions() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [data, setData] = useState<
    { date: string; count: number; level: number }[]
  >([]);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollToLatest = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    // With dir="rtl", scrollLeft 0 keeps the latest (right) edge in view
    el.scrollLeft = 0;
  }, []);

  useEffect(() => {
    setMounted(true);
    fetch("/api/github-contributions")
      .then((res) => res.json())
      .then((json) => {
        if (json.error) {
          setError(json.error);
        } else {
          setData(json);
          setTotal(
            json.reduce(
              (acc: number, d: { count: number }) => acc + d.count,
              0,
            ),
          );
        }
      })
      .catch(() => setError("Failed to load contributions"));
  }, []);

  // Keep the calendar pinned to the most recent weeks (right edge)
  useEffect(() => {
    if (!data.length) return;

    scrollToLatest();
    const frame = requestAnimationFrame(() => {
      scrollToLatest();
      requestAnimationFrame(scrollToLatest);
    });
    const timers = [50, 150, 400, 800].map((ms) =>
      window.setTimeout(scrollToLatest, ms),
    );

    const el = scrollContainerRef.current;
    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => scrollToLatest())
        : null;
    if (el && ro) ro.observe(el);

    window.addEventListener("resize", scrollToLatest);

    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      ro?.disconnect();
      window.removeEventListener("resize", scrollToLatest);
    };
  }, [data, scrollToLatest]);

  const theme = {
    light: ["#f5f5f4", "#d6d3d1", "#a8a29e", "#78716c", "#44403c"],
    dark: ["#1c1917", "#292524", "#44403c", "#78716c", "#a8a29e"],
  };

  if (!mounted || (data.length === 0 && !error)) {
    return (
      <div className="bg-muted mt-4 h-[120px] w-full animate-pulse rounded-md" />
    );
  }

  if (error) {
    return (
      <div className="text-foreground/40 mt-4 font-mono text-sm">
        Could not load contributions — add{" "}
        <code className="bg-secondary rounded px-1 text-xs">GITHUB_TOKEN</code>{" "}
        to .env
      </div>
    );
  }

  return (
    <div className="mt-4">
      <p className="text-foreground/40 mb-3 font-mono text-xs font-light">
        {total.toLocaleString()} contributions this year
      </p>
      {/*
        direction:rtl so the latest (right) edge is the default visible side;
        inner ltr keeps calendar months reading left→right.
      */}
      <div
        ref={scrollContainerRef}
        dir="rtl"
        className="w-full overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        <div dir="ltr" className="min-w-max">
          <ActivityCalendar
            data={data}
            theme={theme}
            colorScheme={resolvedTheme as "light" | "dark"}
            fontSize={11}
            blockSize={10}
            blockMargin={3}
            blockRadius={2}
            showTotalCount={false}
            showColorLegend={false}
          />
        </div>
      </div>
    </div>
  );
}
