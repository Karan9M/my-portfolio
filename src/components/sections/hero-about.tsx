import React from "react";
import { LinkPreview } from "@/components/link-preview";

export function HeroAbout() {
  return (
    <div>
      <div className="text-foreground pt-2 text-base leading-relaxed">
        I&apos;m a full-stack product engineer at heart, shipping B2B SaaS and
        AI products end to end. Right now I&apos;m building at{" "}
        <LinkPreview url="https://superkalam.com">Superkalam</LinkPreview> — a
        YC-backed edtech — owning features from idea to production.
      </div>
      <div className="text-foreground pt-4 text-base leading-relaxed">
        I&apos;m most active on{" "}
        <LinkPreview url="https://x.com/karandotcom">X / Twitter</LinkPreview>{" "}
        where I share what I&apos;m building and thinking about. If you want to
        see my code, most of it lives on{" "}
        <LinkPreview url="https://github.com/karan9m">GitHub</LinkPreview>.
      </div>
      <div className="text-foreground pt-4 text-base leading-relaxed">
        I&apos;ve shipped things like{" "}
        <LinkPreview url="https://www.aileadz.io">AiLeadz</LinkPreview>{" "}
        (250M+ verified contacts, featured on 47+ platforms),{" "}
        <LinkPreview url="https://swiftui.vercel.app">SwiftUI</LinkPreview> — a
        component library with 100+ production-ready components — and a handful
        of AI tools along the way. I like working on things that actually ship
        and actually get used.
      </div>
    </div>
  );
}
