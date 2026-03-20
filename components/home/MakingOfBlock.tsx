"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export interface TimelineMilestone {
  id: string;
  label: string;
  description: string;
  /** 0–100: vertical position along the section */
  at: number;
  /**
   * Which side of the spine the copy block sits (text is always left-aligned in the block).
   * `"left"` → copy column to the **right** of the spine; `"right"` → copy to the **left** of the spine.
   * @deprecated use `align` instead — if only `side` is set, it is mapped for backwards compatibility
   */
  align?: "left" | "right";
  side?: "left" | "right";
  /** Pin block toward viewport edge while node stays on the center spine */
  placeOnPage?: "left" | "right";
}

interface MakingOfBlockProps {
  title?: string;
  linkHref?: string;
  linkLabel?: string;
  milestones?: TimelineMilestone[];
}

const SECTION_MIN_VH = 340;

const DEFAULT_MILESTONES: TimelineMilestone[] = [
  {
    id: "history",
    label: "History",
    description:
      "From a small Italian atelier to a house defined by restraint — decades of devotion to craft and to the unhurried moment.",
    at: 14,
    align: "left",
    placeOnPage: "right",
  },
  {
    id: "origin",
    label: "Origin",
    description:
      "Tuscany and Veneto terroir; materials chosen for the long arc of aging and the clarity of tradition.",
    at: 32,
    align: "right",
    placeOnPage: "left",
  },
  {
    id: "craft",
    label: "Craft",
    description:
      "Each leaf and draw measured by hand — no rush, no theatrics — only lineage and patience.",
    at: 52,
    align: "left",
    placeOnPage: "right",
  },
  {
    id: "materials",
    label: "Materials",
    description:
      "Wrapper, binder, and filler selected as a single composition — balance over novelty.",
    at: 70,
    align: "right",
    placeOnPage: "left",
  },
  {
    id: "ritual",
    label: "Ritual",
    description:
      "Miracolo exists in the space between gesture and legacy — the cigar as instrument of pause.",
    at: 88,
    align: "left",
    placeOnPage: "right",
  },
];

/** Which side of the spine the copy sits (block placement, not text alignment). */
function milestoneBlockSide(m: TimelineMilestone, index: number): "left" | "right" {
  if (m.align === "left" || m.align === "right") return m.align;
  if (m.side === "right") return "left";
  if (m.side === "left") return "right";
  return index % 2 === 0 ? "left" : "right";
}

const LERP_FACTOR = 0.04;

/**
 * Scroll-driven vertical gold timeline: a line grows down the page; milestones
 * reveal and strengthen as progress passes each point (viewport-centered scan).
 */
export function MakingOfBlock({
  title = "The making of",
  linkHref = "/history",
  linkLabel = "Read our history",
  milestones = DEFAULT_MILESTONES,
}: MakingOfBlockProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [scanPosition, setScanPosition] = useState(0);
  const targetRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const sectionHeight = rect.height;
      const linePosition = viewportCenter - rect.top;
      const percentage = (linePosition / sectionHeight) * 100;
      targetRef.current = Math.max(0, Math.min(100, percentage));
    };

    const animate = () => {
      handleScroll();
      const target = targetRef.current;
      setScanPosition((prev) => {
        const diff = target - prev;
        const next = prev + diff * LERP_FACTOR;
        const done = Math.abs(diff) < 0.12;
        if (!done) rafRef.current = requestAnimationFrame(animate);
        else rafRef.current = null;
        return done ? target : next;
      });
    };

    const onScroll = () => {
      handleScroll();
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    handleScroll();
    targetRef.current = (() => {
      const section = sectionRef.current;
      if (!section) return 0;
      const rect = section.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const linePosition = viewportCenter - rect.top;
      const pct = (linePosition / rect.height) * 100;
      return Math.max(0, Math.min(100, pct));
    })();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-10"
      style={{ minHeight: `${SECTION_MIN_VH}vh` }}
      aria-label="Brand timeline"
    >
      <div className="relative mx-auto max-w-7xl px-4 md:px-10" style={{ minHeight: `${SECTION_MIN_VH}vh` }}>
        <div className="pointer-events-none sticky top-0 z-20 flex justify-center bg-gradient-to-b from-background from-55% to-transparent pt-10 pb-5 md:pt-14 md:pb-7">
          <h2 className="font-sans text-xs font-medium uppercase tracking-[0.35em] text-gold">{title}</h2>
        </div>

        {/* Vertical gold line — grows with scroll progress through this track */}
        <div
          className="pointer-events-none absolute left-1/2 top-[5.25rem] z-0 w-0 -translate-x-1/2 md:top-[6.75rem]"
          style={{ bottom: "4.5rem" }}
          aria-hidden
        >
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gold/30" />
          <div
            className="absolute left-1/2 top-0 w-[2px] -translate-x-1/2 bg-gold"
            style={{ height: `${scanPosition}%`, boxShadow: "0 0 14px rgba(191, 145, 31, 0.22)" }}
          />
        </div>

        {milestones.map((m, i) => {
          const blockSide = milestoneBlockSide(m, i);
          const reached = scanPosition >= m.at - 1.5;
          const active = scanPosition >= m.at + 3;

          const blockLeftOfLine = blockSide === "right";
          const blockRightOfLine = blockSide === "left";

          const pinRight = blockRightOfLine && m.placeOnPage === "right";
          const pinLeft = blockLeftOfLine && m.placeOnPage === "left";

          /** Always centered on the vertical spine (same axis as the gold line). */
          const dotOnSpine = (
            <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 flex w-12 -translate-x-1/2 -translate-y-1/2 justify-center md:w-14">
              <div
                className={`rounded-full border-2 border-gold bg-background transition-all duration-300 ease-out ${
                  active ? "h-3.5 w-3.5" : "h-2.5 w-2.5"
                } ${
                  reached
                    ? "border-gold bg-gold/25 shadow-[0_0_12px_rgba(191,145,31,0.35)]"
                    : "border-gold/40"
                }`}
              />
            </div>
          );

          const copyInner = (
            <div className="flex w-full max-w-md flex-col items-start text-left">
              <div
                className={`mb-2 h-px bg-gold transition-all duration-500 ease-out ${
                  reached ? "mb-2 w-full max-w-[4.5rem] opacity-100 md:max-w-[6rem]" : "mb-2 w-0 opacity-0"
                }`}
              />
              <h3
                className={`w-full text-left font-sans text-[10px] uppercase tracking-[0.28em] transition-opacity duration-300 ${
                  reached ? "text-gold opacity-100" : "text-gold/60 opacity-40"
                }`}
              >
                {m.label}
              </h3>
              <p
                className={`mt-2 max-w-[20rem] text-left font-sans text-sm leading-relaxed md:text-base ${
                  active ? "text-foreground opacity-100" : "text-foreground-muted opacity-50"
                }`}
              >
                {m.description}
              </p>
            </div>
          );

          const rowShell = "relative w-full min-h-[4.5rem]";

          return (
            <div
              key={m.id}
              className="absolute left-0 right-0 z-10"
              style={{ top: `${m.at}%`, transform: "translateY(-50%)" }}
            >
              {pinRight ? (
                <div className={rowShell}>
                  {dotOnSpine}
                  <div className="flex w-full justify-end pt-0.5 pb-0.5 md:pr-2 lg:pr-6">
                    <div className="pl-2 md:pl-4">{copyInner}</div>
                  </div>
                </div>
              ) : pinLeft ? (
                <div className={rowShell}>
                  {dotOnSpine}
                  <div className="flex w-full justify-start pl-0 pt-0.5 pb-0.5 md:pl-2 lg:pl-6">
                    <div className="pr-2 md:pr-4">{copyInner}</div>
                  </div>
                </div>
              ) : (
                <div className={`${rowShell} grid w-full grid-cols-2 items-center gap-x-2 md:gap-x-4`}>
                  {dotOnSpine}
                  <div className="flex min-w-0 justify-end pr-4 md:mr-2 md:pr-8">
                    {blockLeftOfLine ? copyInner : null}
                  </div>
                  <div className="flex min-w-0 justify-start pl-4 md:ml-2 md:pl-8">
                    {blockRightOfLine ? copyInner : null}
                  </div>
                </div>
              )}
            </div>
          );
        })}

        <div className="absolute bottom-7 left-0 right-0 z-10 flex justify-center px-6 md:bottom-11">
          <Link
            href={linkHref}
            className="text-xs uppercase tracking-widest text-foreground transition-colors duration-300 hover:text-gold"
          >
            {linkLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
