"use client";

import { Maximize2, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { ProjectScreenshot } from "@/data/portfolio";

export function AchalPreview({
  screenshots,
}: {
  screenshots: ProjectScreenshot[];
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxOpen]);

  const current = screenshots[activeIdx];
  if (!current) return null;

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-[0_14px_40px_-24px_rgba(15,18,17,0.28)]">
        {/* Header tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface px-3 py-2.5 sm:px-4">
          <div
            role="tablist"
            aria-label="Achal AI product screenshots"
            className="inline-flex flex-wrap items-center gap-1"
          >
            {screenshots.map((shot, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={shot.src}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-accent text-accent-ink"
                      : "text-ink-secondary hover:bg-surface-muted hover:text-ink"
                  }`}
                >
                  {shot.label ?? `View 0${idx + 1}`}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Expand screenshot"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-2.5 py-1 font-mono text-[10px] text-ink-secondary transition-colors hover:border-border-strong hover:text-ink cursor-pointer"
          >
            <Maximize2 className="h-3 w-3" />
            Expand
          </button>
        </div>

        {/* Active screenshot */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="group relative block w-full overflow-hidden bg-[#0c0e1a] text-left cursor-zoom-in"
          aria-label={`View full size: ${current.alt}`}
        >
          <img
            src={current.src}
            alt={current.alt}
            className="block aspect-[16/9] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
          />
        </button>

        {/* Caption bar */}
        {current.caption && (
          <div className="flex items-center justify-between gap-3 border-t border-border bg-surface-muted px-4 py-2.5">
            <p className="text-xs text-ink-secondary">{current.caption}</p>
            <span className="shrink-0 font-mono text-[10px] text-ink-muted">
              {activeIdx + 1} / {screenshots.length}
            </span>
          </div>
        )}
      </div>

      {/* Lightbox modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 animate-fade-in"
          style={{ backgroundColor: "var(--backdrop)" }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl animate-modal-in"
          >
            <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3">
              <div className="flex flex-wrap items-center gap-2">
                {screenshots.map((shot, idx) => (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                      idx === activeIdx
                        ? "bg-accent text-accent-ink"
                        : "text-ink-secondary hover:bg-surface-muted hover:text-ink"
                    }`}
                  >
                    {shot.label ?? `View 0${idx + 1}`}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close screenshot preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-bg text-ink-secondary hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-[#0c0e1a]">
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
            {current.caption && (
              <div className="border-t border-border bg-surface-muted px-5 py-3 text-xs text-ink-secondary">
                {current.caption}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
