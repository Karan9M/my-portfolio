"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface BlogInteractionsProps {
  slug: string;
}

export function BlogInteractions({ slug }: BlogInteractionsProps) {
  const [label, setLabel] = useState("Share this post →");
  const [busy, setBusy] = useState(false);

  const handleShare = async () => {
    if (busy) return;
    setBusy(true);
    const shareUrl =
      typeof window !== "undefined"
        ? window.location.href
        : `https://example.com/blog/${slug}`;
    const title = typeof document !== "undefined" ? document.title : "";

    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({ title, url: shareUrl });
        setLabel("Shared →");
      } else {
        await navigator.clipboard.writeText(shareUrl);
        setLabel("Link copied →");
      }
      window.setTimeout(() => setLabel("Share this post →"), 2000);
    } catch {
      /* user cancelled / unsupported */
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mb-8 flex items-center gap-3 pt-2 md:mb-4">
      <button
        type="button"
        onClick={handleShare}
        disabled={busy}
        className={cn(
          "text-foreground/40 hover:text-foreground/70 font-mono text-xs transition-colors",
          "disabled:opacity-50",
        )}
      >
        {label}
      </button>
    </div>
  );
}
