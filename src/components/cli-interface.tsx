"use client";

import { Subheading } from "@/components/subheading";
import { DATA } from "@/data/resume";
import { SPRING_CONFIG } from "@/lib/motion-config";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { JetBrains_Mono } from "next/font/google";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-cli-mono",
});

/** Original portfolio banner — “KARAN CLI” */
const ASCII_ART = `
██   ██  █████  ██████   █████  ███    ██      ██████ ██      ██
██  ██  ██   ██ ██   ██ ██   ██ ████   ██     ██      ██      ██
█████   ███████ ██████  ███████ ██ ██  ██     ██      ██      ██
██  ██  ██   ██ ██   ██ ██   ██ ██  ██ ██     ██      ██      ██
██   ██ ██   ██ ██   ██ ██   ██ ██   ████      ██████ ███████ ██
`.trimEnd();

const MOBILE_ASCII = `
██   ██  ██████ ██      ██
██  ██  ██      ██      ██
█████   ██      ██      ██
██  ██  ██      ██      ██
██   ██  ██████ ███████ ██
`.trimEnd();

const SEP = "__SEP__";
const COLOR_STORAGE_KEY = "cli-text-color";

const CLI_COLORS = [
  {
    id: "default",
    label: "default",
    /** Theme-aware; resolved at render via CSS */
    value: null as string | null,
    swatch: "linear-gradient(135deg, #a8a29e 0%, #44403c 100%)",
  },
  { id: "green", label: "green", value: "#16a34a", swatch: "#16a34a" },
  { id: "amber", label: "amber", value: "#d97706", swatch: "#d97706" },
  { id: "cyan", label: "cyan", value: "#0891b2", swatch: "#0891b2" },
  { id: "violet", label: "violet", value: "#7c3aed", swatch: "#7c3aed" },
  { id: "rose", label: "rose", value: "#e11d48", swatch: "#e11d48" },
  { id: "sky", label: "sky", value: "#0284c8", swatch: "#0284c8" },
  { id: "lime", label: "lime", value: "#65a30d", swatch: "#65a30d" },
] as const;

type CliColorId = (typeof CLI_COLORS)[number]["id"];

interface CliInterfaceProps {
  onGuiCommand: () => void;
}

const ALIASES: Record<string, string> = {
  ls: "projects",
  h: "help",
  "?": "help",
  v: "version",
  g: "gui",
  a: "about",
  s: "skills",
  e: "exp",
  p: "projects",
  c: "contact",
  colour: "color",
  col: "color",
};

function stripMd(text: string) {
  return text.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

const SHORT_DEGREES: Record<string, string> = {
  "Bachelor of Engineering — Computer Science & Information Technology (Lateral Entry via Diploma)":
    "B.E. CS & IT",
  "Diploma — Computer Science": "Diploma, Computer Science",
};

function colorHelp(current: string) {
  const names = CLI_COLORS.map((c) => c.id).join(" · ");
  return (
    "terminal text color\n\n" +
    `  current   ${current}\n` +
    `  options   ${names}\n\n` +
    "usage\n" +
    "  color            list colors\n" +
    "  color green      set text color\n" +
    "  color default    reset to theme\n\n" +
    "or tap the dots in the title bar"
  );
}

const COMMANDS: Record<string, string | (() => string)> = {
  help:
    "available commands\n\n" +
    "  help       show this help          (h, ?)\n" +
    "  about      who i am                (a)\n" +
    "  skills     technical skills        (s)\n" +
    "  exp        work experience         (e)\n" +
    "  projects   selected projects       (p, ls)\n" +
    "  edu        education\n" +
    "  contact    email & phone           (c)\n" +
    "  social     social links\n" +
    "  color      text color              (col)\n" +
    "  version    cli version             (v)\n" +
    "  clear      clear the screen\n" +
    "  gui        back to portfolio       (g)\n\n" +
    "tab completes · ↑↓ history · click a line to copy",
  about: () =>
    `${stripMd(DATA.name.replace(/[^\w\s.-]/g, "").trim())}\n${stripMd(DATA.description)}\n\n${stripMd(DATA.summary)}`,
  skills: () => DATA.skills.join(" · "),
  exp: () =>
    DATA.work
      .map(
        (job) =>
          `${job.company} — ${job.title}\n${job.start} – ${job.end}\n${job.description}`,
      )
      .join("\n\n"),
  projects: () =>
    DATA.projects
      .slice(0, 6)
      .map(
        (p) =>
          `${p.title}\n${p.description}\n${p.technologies.slice(0, 6).join(" · ")}`,
      )
      .join("\n\n"),
  edu: () =>
    DATA.education
      .map((e) => {
        const degree = SHORT_DEGREES[e.degree] ?? e.degree;
        return `${e.school} — ${degree}\n${e.start} – ${e.end}`;
      })
      .join("\n\n"),
  contact: () => `email   ${DATA.contact.email}\nphone   ${DATA.contact.tel}`,
  social: () =>
    Object.entries(DATA.contact.social)
      .map(([platform, data]) => `${platform.padEnd(10)} ${data.url}`)
      .join("\n"),
  version: () => "karan.dev cli  ·  v2.0.0",
  clear: "CLEAR",
  gui: "GUI",
};

function isCliColorId(value: string): value is CliColorId {
  return CLI_COLORS.some((c) => c.id === value);
}

function linkify(text: string) {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return text.split(urlRegex).map((part, i) => {
    if (part.match(urlRegex)) {
      return (
        <a
          key={i}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-dotted underline-offset-4 opacity-90 transition-opacity hover:opacity-100"
          style={{ color: "var(--cli-text)", textDecorationColor: "color-mix(in oklab, var(--cli-text) 35%, transparent)" }}
          onClick={(e) => e.stopPropagation()}
        >
          {part}
        </a>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function Prompt() {
  return (
    <span className="shrink-0 select-none">
      <span className="font-medium" style={{ color: "var(--cli-text)" }}>
        dev@karan
      </span>
      <span style={{ color: "var(--cli-text-faint)" }}>:</span>
      <span style={{ color: "var(--cli-text-muted)" }}>~</span>
      <span style={{ color: "var(--cli-text-faint)" }}>$</span>
    </span>
  );
}

function AsciiBanner({ compact }: { compact: boolean }) {
  return (
    <pre
      aria-hidden
      className={cn(
        "mb-1 select-none overflow-x-hidden whitespace-pre leading-[1.15]",
        compact
          ? "text-[clamp(6px,2.8vw,11px)]"
          : "text-[clamp(7px,1.55vw,12px)]",
      )}
      style={{ color: "var(--cli-text)" }}
    >
      {compact ? MOBILE_ASCII : ASCII_ART}
    </pre>
  );
}

function ColorSwatches({
  value,
  onChange,
}: {
  value: CliColorId;
  onChange: (id: CliColorId) => void;
}) {
  return (
    <div
      className="flex items-center gap-1.5"
      role="radiogroup"
      aria-label="Terminal text color"
      onClick={(e) => e.stopPropagation()}
    >
      {CLI_COLORS.map((c) => {
        const active = value === c.id;
        return (
          <motion.button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={c.label}
            title={`color ${c.label}`}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 500, damping: 28 }}
            onClick={() => onChange(c.id)}
            className={cn(
              "relative size-3 rounded-full outline-none transition-[box-shadow]",
              "ring-1 ring-black/10 dark:ring-white/20",
              active &&
                "ring-2 ring-offset-1 ring-offset-white ring-stone-500/50 dark:ring-offset-neutral-900 dark:ring-white/40",
            )}
            style={{ background: c.swatch }}
          >
            {active ? (
              <span className="absolute inset-0 flex items-center justify-center">
                <Check
                  className="size-2 drop-shadow-sm"
                  strokeWidth={3}
                  style={{
                    color: c.id === "default" || c.id === "amber" || c.id === "lime"
                      ? "#fafaf9"
                      : "#fff",
                  }}
                />
              </span>
            ) : null}
          </motion.button>
        );
      })}
    </div>
  );
}

function bootLines(compact: boolean) {
  return [
    compact ? "__ASCII_MOBILE__" : "__ASCII__",
    "",
    "welcome to karan's portfolio cli.",
    'type "help" to get started — or "color" to recolor.',
    SEP,
  ];
}

export function CliInterface({ onGuiCommand }: CliInterfaceProps) {
  const [input, setInput] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const [lines, setLines] = useState<string[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [colorId, setColorId] = useState<CliColorId>("default");
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const bootDone = useRef(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem(COLOR_STORAGE_KEY);
      if (saved && isCliColorId(saved)) setColorId(saved);
    } catch {
      /* ignore */
    }
    const onResize = () => setIsMobile(window.innerWidth < 640);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem(COLOR_STORAGE_KEY, colorId);
    } catch {
      /* ignore */
    }
  }, [colorId, mounted]);

  useEffect(() => {
    if (!mounted || bootDone.current) return;
    bootDone.current = true;
    setLines(bootLines(isMobile));
  }, [mounted, isMobile]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [lines]);

  const focusInput = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  const activeColor = useMemo(
    () => CLI_COLORS.find((c) => c.id === colorId) ?? CLI_COLORS[0],
    [colorId],
  );

  const cliColorStyle = useMemo(() => {
    const base = activeColor.value ?? "hsl(var(--foreground))";
    return {
      fontFamily: "var(--font-cli-mono), ui-monospace, monospace",
      ["--cli-text" as string]: base,
      ["--cli-text-muted" as string]: activeColor.value
        ? `color-mix(in oklab, ${activeColor.value} 72%, transparent)`
        : "hsl(var(--foreground) / 0.7)",
      ["--cli-text-faint" as string]: activeColor.value
        ? `color-mix(in oklab, ${activeColor.value} 40%, transparent)`
        : "hsl(var(--foreground) / 0.4)",
      ["--cli-caret" as string]: base,
    } as React.CSSProperties;
  }, [activeColor]);

  const setColor = useCallback((id: CliColorId) => {
    setColorId(id);
  }, []);

  const appendExchange = (cmd: string, outputLines: string[]) => {
    setLines((prev) => [...prev, `$ ${cmd}`, ...outputLines, SEP]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const parts = trimmed.toLowerCase().split(/\s+/);
    const [command, ...args] = parts;
    const resolved = ALIASES[command] || command;

    if (resolved === "clear") {
      setLines(bootLines(isMobile));
      return;
    }

    if (resolved === "gui") {
      appendExchange(trimmed, ["switching to gui…"]);
      window.setTimeout(onGuiCommand, 420);
      return;
    }

    if (resolved === "color") {
      const next = args[0];
      if (!next || next === "list" || next === "ls") {
        appendExchange(trimmed, colorHelp(colorId).split("\n"));
        return;
      }
      if (next === "reset") {
        setColor("default");
        appendExchange(trimmed, ["text color → default"]);
        return;
      }
      if (isCliColorId(next)) {
        setColor(next);
        appendExchange(trimmed, [`text color → ${next}`]);
        return;
      }
      appendExchange(trimmed, [
        `unknown color: ${next}`,
        `try: ${CLI_COLORS.map((c) => c.id).join(", ")}`,
      ]);
      return;
    }

    const handler = COMMANDS[resolved];
    if (!handler) {
      appendExchange(trimmed, [
        `command not found: ${command}`,
        'try "help"',
      ]);
      return;
    }

    const response = typeof handler === "function" ? handler() : handler;
    appendExchange(trimmed, response.split("\n"));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setHistory((prev) => [input, ...prev]);
    setHistoryIndex(-1);
    runCommand(input);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIndex < history.length - 1) {
        const next = historyIndex + 1;
        setHistoryIndex(next);
        setInput(history[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const next = historyIndex - 1;
        setHistoryIndex(next);
        setInput(history[next]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput("");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const pool = [
        ...Object.keys(COMMANDS),
        ...Object.keys(ALIASES),
        "color",
        ...CLI_COLORS.map((c) => c.id),
      ];
      const matches = [...new Set(pool)].filter((c) =>
        c.startsWith(input.toLowerCase().trim()),
      );
      if (matches.length === 1) setInput(matches[0]);
      else if (input.toLowerCase().startsWith("color ")) {
        const partial = input.slice(6).trim().toLowerCase();
        const colorMatches = CLI_COLORS.map((c) => c.id).filter((c) =>
          c.startsWith(partial),
        );
        if (colorMatches.length === 1) setInput(`color ${colorMatches[0]}`);
      }
    } else if (e.key === "l" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      setLines(bootLines(isMobile));
    }
  };

  const copyLine = async (text: string) => {
    if (
      !text.trim() ||
      text.startsWith("$") ||
      text === SEP ||
      text.startsWith("__ASCII")
    ) {
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  if (!mounted) {
    return (
      <div className="pt-2">
        <Subheading>CLI</Subheading>
        <div className="bg-muted/40 mt-6 h-[min(72vh,36rem)] animate-pulse rounded-md" />
      </div>
    );
  }

  const toast = (
    <AnimatePresence mode="wait">
      {copied ? (
        <motion.div
          key="cli-copy-toast"
          initial={{ opacity: 0, scale: 0.85, filter: "blur(8px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 0.9, filter: "blur(6px)" }}
          transition={SPRING_CONFIG}
          className="pointer-events-none fixed inset-x-0 bottom-20 z-[200] mx-auto flex w-fit items-center gap-2 rounded-lg bg-gradient-to-b from-stone-600 to-neutral-900 px-4 py-3 text-sm text-white shadow-lg ring-1 ring-white/20 ring-offset-2 ring-offset-stone-700 ring-inset"
        >
          <Check className="size-3.5" strokeWidth={2.5} />
          copied to clipboard
        </motion.div>
      ) : null}
    </AnimatePresence>
  );

  return (
    <>
      {createPortal(toast, document.body)}

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={SPRING_CONFIG}
        className={cn("pt-2", jetbrainsMono.variable)}
      >
        <Subheading>CLI</Subheading>

        <p className="text-foreground mt-3 max-w-xl text-base leading-relaxed">
          A tiny terminal over the same portfolio. Type{" "}
          <span className="font-mono text-[13px]">help</span>, recolor with{" "}
          <span className="font-mono text-[13px]">color</span> — or hop back
          with{" "}
          <button
            type="button"
            onClick={onGuiCommand}
            className="text-primary font-mono text-[13px] underline decoration-dotted underline-offset-4 transition-colors hover:decoration-solid"
          >
            gui
          </button>
          .
        </p>

        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...SPRING_CONFIG, delay: 0.06 }}
          onClick={focusInput}
          className={cn(
            "mt-6 flex h-[min(72vh,38rem)] flex-col overflow-hidden rounded-md",
            "border border-dashed border-foreground/15 bg-white/70 shadow-sm",
            "dark:border-white/15 dark:bg-neutral-900/50",
          )}
          style={cliColorStyle}
        >
          <div className="border-foreground/10 flex items-center justify-between gap-3 border-b border-dashed px-3 py-2 text-[11px] tracking-wide">
            <span className="text-foreground/40 shrink-0">karan.dev — bash</span>
            <ColorSwatches value={colorId} onChange={setColor} />
          </div>

          <div
            className={cn(
              "min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3 text-[12.5px] leading-relaxed md:px-4 md:text-[13px]",
              "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            )}
          >
            <div>
              {lines.map((line, i) => {
                if (line === "__ASCII__" || line === "__ASCII_MOBILE__") {
                  return (
                    <AsciiBanner
                      key={`ascii-${i}`}
                      compact={line === "__ASCII_MOBILE__"}
                    />
                  );
                }

                if (line === SEP) {
                  return (
                    <div
                      key={`sep-${i}`}
                      className="my-3 border-t border-dashed"
                      style={{
                        borderColor:
                          "color-mix(in oklab, var(--cli-text) 18%, transparent)",
                      }}
                      aria-hidden
                    />
                  );
                }

                const isCmd = line.startsWith("$");
                const canCopy = !isCmd && Boolean(line.trim());

                return (
                  <motion.div
                    key={`${i}-${line.slice(0, 24)}`}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className={cn(
                      "group relative break-words whitespace-pre-wrap",
                      canCopy &&
                        "hover:bg-foreground/[0.03] -mx-1 cursor-pointer rounded-sm px-1",
                    )}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (canCopy) copyLine(line);
                    }}
                  >
                    {isCmd ? (
                      <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <Prompt />
                        <span style={{ color: "var(--cli-text)" }}>
                          {line.slice(2)}
                        </span>
                      </span>
                    ) : (
                      <span style={{ color: "var(--cli-text-muted)" }}>
                        {linkify(line)}
                      </span>
                    )}

                    {canCopy ? (
                      <span
                        className="absolute top-0.5 right-0 opacity-0 transition-opacity group-hover:opacity-100"
                        style={{ color: "var(--cli-text-faint)" }}
                      >
                        <Copy className="size-3" />
                      </span>
                    ) : null}
                  </motion.div>
                );
              })}
            </div>
            <div ref={bottomRef} className="h-1" />
          </div>

          <form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="border-foreground/10 bg-background/80 flex items-center gap-2 border-t border-dashed px-3 py-2.5 backdrop-blur-sm md:px-4"
          >
            <Prompt />
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="placeholder:text-foreground/25 min-w-0 flex-1 bg-transparent text-[12.5px] outline-none md:text-[13px]"
              style={{
                color: "var(--cli-text)",
                caretColor: "var(--cli-caret)",
              }}
              placeholder="type a command…"
              autoFocus
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
            />
            <kbd
              className="hidden shrink-0 text-[10px] tracking-wide sm:inline"
              style={{ color: "var(--cli-text-faint)" }}
            >
              ↵
            </kbd>
          </form>
        </motion.div>

        <p className="text-foreground/35 mt-3 text-[11px] tracking-wide">
          ctrl+l clear · tab complete · color &lt;name&gt;
        </p>
      </motion.div>
    </>
  );
}
