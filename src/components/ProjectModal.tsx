"use client";

import { ArrowUpRight, CheckCircle2, Github, X } from "lucide-react";
import { useEffect } from "react";
import type { ProjectItem } from "@/data/portfolio";
import { ProjectCardVisual } from "./ProjectVisual";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 animate-fade-in"
      style={{ backgroundColor: "var(--backdrop)" }}
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border bg-surface shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border bg-surface/95 px-6 py-4 backdrop-blur-sm sm:px-8">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              <span>{project.category}</span>
              <span>·</span>
              <span>{project.context}</span>
              <span>·</span>
              <span>{project.period}</span>
            </div>
            <h2
              id="modal-title"
              className="mt-1 font-serif text-2xl font-medium tracking-tight text-ink sm:text-3xl"
            >
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-bg text-ink-secondary transition-colors hover:border-border-strong hover:text-ink cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-8 px-6 py-6 sm:px-8 sm:py-8">
          {/* Action bar + role */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-ink-secondary">
              <span className="font-medium text-ink">Role:</span> {project.role}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-xs font-medium text-accent-ink transition-colors hover:bg-accent-hover"
                >
                  Live Demo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-4 py-1.5 text-xs font-medium text-ink transition-colors hover:border-border-strong"
                >
                  <Github className="h-3.5 w-3.5" />
                  Source Code
                </a>
              )}
              {project.links.writeup && (
                <a
                  href={project.links.writeup}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-xs font-medium text-accent-ink transition-colors hover:bg-accent-hover"
                >
                  Read Write-up
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Visual / Screenshot Gallery */}
          {project.screenshots.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {project.screenshots.map((shot, idx) => (
                <figure
                  key={shot.src}
                  className={`overflow-hidden rounded-xl border border-border bg-surface-muted ${
                    idx === 0 ? "sm:col-span-2" : ""
                  }`}
                >
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="w-full object-cover"
                  />
                  {shot.caption && (
                    <figcaption className="border-t border-border px-3 py-2 font-mono text-[11px] text-ink-muted">
                      {shot.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          ) : (
            <ProjectCardVisual project={project} />
          )}

          {/* Metric pills */}
          <div className="flex flex-wrap gap-2">
            {project.highlightMetrics.map((metric) => (
              <span
                key={metric}
                className="rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-xs font-medium text-accent"
              >
                {metric}
              </span>
            ))}
          </div>

          {/* Problem */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              The Problem
            </h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
              {project.problem}
            </p>
          </div>

          {/* Pipeline (when available) */}
          {project.pipeline && project.pipeline.length > 0 && (
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Pipeline Flow
              </h3>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {project.pipeline.map((step, i) => (
                  <div
                    key={step.label}
                    className="rounded-xl border border-border bg-bg p-3.5"
                  >
                    <div className="font-mono text-[10px] text-accent">
                      0{i + 1}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-ink">
                      {step.label}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Solution */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              What I Built
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.solution.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[15px] leading-relaxed text-ink-secondary"
                >
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-accent"
                    strokeWidth={1.75}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Engineering Highlights */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Key Engineering Decisions
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {project.engineeringHighlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border bg-surface-muted p-4"
                >
                  <div className="text-sm font-semibold text-ink">
                    {item.title}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Stack */}
          <div className="border-t border-border pt-5">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Tech Stack
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border bg-bg px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
