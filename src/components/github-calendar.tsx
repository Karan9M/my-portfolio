"use client";

import React, { useEffect, useState, useRef } from "react";
import { ActivityCalendar } from "react-activity-calendar";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { BorderBeam } from "@/components/magicui/border-beam";

export function GithubContributions() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [data, setData] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    fetch("/api/github-contributions")
      .then((res) => res.json())
      .then((json) => {
        if (json.error) {
          setError(json.error);
        } else {
          setData(json);
        }
      })
      .catch(() => setError("Failed to load contributions"));
  }, []);

  useEffect(() => {
    if (data.length > 0 && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      container.scrollLeft = container.scrollWidth;
      
      const timer = setTimeout(() => {
        container.scrollLeft = container.scrollWidth;
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [data]);

  const theme = {
    light: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
    dark: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"],
  };

  const totalContributions = data.reduce((acc, curr) => acc + curr.count, 0);

  if (!mounted || (data.length === 0 && !error)) {
    return (
      <div className="w-full h-[160px] rounded-xl bg-muted animate-pulse" />
    );
  }

  if (error) {
    return (
      <div className="w-full h-[160px] rounded-xl bg-muted flex items-center justify-center p-4 text-center">
        <p className="text-sm text-muted-foreground">
          {error}. 
          <br/>
          Make sure to add <code className="bg-background px-1 py-0.5 rounded">GITHUB_TOKEN</code> to your .env file!
        </p>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-xl">
      <BorderBeam
        duration={6}
        size={400}
        className="from-transparent via-purple-500 to-transparent"
      />
      <BorderBeam
        duration={6}
        delay={3}
        size={400}
        className="from-transparent via-pink-500 to-transparent"
      />
      <motion.div
        className="w-full overflow-hidden rounded-xl bg-card hover:shadow-lg transition-shadow duration-300 p-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b pb-3 border-border/50">
          <div>
            <h3 className="font-semibold text-base text-foreground">GitHub Activity</h3>
            <p className="text-xs text-muted-foreground">My open source contributions</p>
          </div>
          <div className="text-xs sm:text-sm font-medium text-muted-foreground sm:text-right">
            <span className="text-base sm:text-lg font-bold text-foreground tabular-nums">{totalContributions}</span> contributions this year
          </div>
        </div>
        <div 
          ref={scrollContainerRef}
          className="w-full overflow-x-auto p-4 flex md:justify-center justify-start transition-transform duration-300 hover:scale-[1.02] no-scrollbar scroll-smooth"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          <div className="min-w-max">
            <ActivityCalendar
              data={data}
              theme={theme}
              colorScheme={resolvedTheme as "light" | "dark"}
              fontSize={12}
              blockSize={12}
              blockMargin={4}
              showTotalCount={false}
              showColorLegend={false}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}