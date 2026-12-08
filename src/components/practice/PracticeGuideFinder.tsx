"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { PracticeSlug } from "@/lib/practice-guide";

const entries: { slug: PracticeSlug; topic: string; name: string }[] = [
  { slug: "syzygy", topic: "Founder growth", name: "Syzygy" },
  { slug: "stratum", topic: "Web3", name: "Stratum" },
  { slug: "sourcing", topic: "IT & AI sourcing", name: "RampRate Sourcing" },
  { slug: "biochain", topic: "Biologics sourcing", name: "BioChain" },
  { slug: "impactsoul", topic: "Community impact", name: "ImpactSoul" },
  { slug: "torque", topic: "Critical issues", name: "Torque" },
];

export default function PracticeGuideFinder({
  chapters,
}: {
  chapters: Record<PracticeSlug, ReactNode>;
}) {
  const [active, setActive] = useState<PracticeSlug>("syzygy");
  const [enhanced, setEnhanced] = useState(false);

  useEffect(() => {
    let scrollFrame = 0;
    const syncHash = () => {
      const entry = entries.find(
        ({ slug }) => window.location.hash === "#" + slug,
      );
      if (!entry) return;
      setActive(entry.slug);
      window.cancelAnimationFrame(scrollFrame);
      scrollFrame = window.requestAnimationFrame(() => {
        document.getElementById(entry.slug)?.scrollIntoView({ block: "start" });
      });
    };
    const frame = window.requestAnimationFrame(() => {
      setEnhanced(true);
      syncHash();
    });
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(scrollFrame);
      window.removeEventListener("hashchange", syncHash);
    };
  }, []);

  function select(slug: PracticeSlug) {
    setActive(slug);
    window.history.replaceState(window.history.state, "", "#" + slug);
  }

  return (
    <>
      <ul
        aria-label="Jump to a practice"
        className="directory"
        hidden={enhanced}
      >
        {entries.map(({ slug, name }) => (
          <li key={slug}>
            <a href={"#" + slug}>{name}</a>
          </li>
        ))}
      </ul>
      <div className="practice-finder" hidden={!enhanced}>
        <p id="finder-title" className="eyebrow">
          Choose a practice area
        </p>
        <div
          aria-labelledby="finder-title"
          className="finder-tabs"
          role="tablist"
        >
          {entries.map(({ slug, name, topic }, index) => (
            <button
              key={slug}
              type="button"
              id={slug + "-tab"}
              role="tab"
              aria-label={topic + ": " + name}
              aria-controls={slug}
              aria-selected={active === slug}
              tabIndex={active === slug ? 0 : -1}
              onClick={() => select(slug)}
              onKeyDown={(event) => {
                let next: number;
                switch (event.key) {
                  case "ArrowLeft":
                    next = (index + entries.length - 1) % entries.length;
                    break;
                  case "ArrowRight":
                    next = (index + 1) % entries.length;
                    break;
                  case "Home":
                    next = 0;
                    break;
                  case "End":
                    next = entries.length - 1;
                    break;
                  default:
                    return;
                }
                event.preventDefault();
                const target = entries[next].slug;
                select(target);
                document
                  .getElementById(target + "-tab")
                  ?.focus({ preventScroll: true });
              }}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>
      <div className={enhanced ? "practices finder-enhanced" : "practices"}>
        {entries.map(({ slug }) => (
          <article
            key={slug}
            id={slug}
            className="practice"
            role={enhanced ? "tabpanel" : undefined}
            aria-labelledby={slug + (enhanced ? "-tab" : "-title")}
            tabIndex={enhanced ? 0 : undefined}
            hidden={enhanced && active !== slug}
          >
            {chapters[slug]}
          </article>
        ))}
      </div>
    </>
  );
}
