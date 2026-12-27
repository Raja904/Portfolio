"use client";

import { ArrowUpRight, Github } from "lucide-react";
import { useState } from "react";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { ProjectModal } from "./ProjectModal";
import { ProjectCardVisual } from "./ProjectVisual";

const FILTERS: ProjectCategory[] = [
  "All",
  "AI & Agents",
  "Research & ML",
  "Full-Stack",
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visible =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="work" className="border-b border-border scroll-mt-16">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        {/* Section Header + Filters */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              Selected Work
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              Case studies &amp; research builds
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-secondary">
              Click any project to inspect the problem, pipeline architecture,
              engineering trade-offs, and results.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex flex-wrap gap-1.5 rounded-full border border-border bg-surface p-1 self-start md:self-auto"
          >
            {FILTERS.map((filter) => {
              const active = filter === activeFilter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-accent text-accent-ink"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visible.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelected(project)}
              className="group flex cursor-pointer flex-col rounded-2xl border border-border bg-surface p-5 transition-all duration-200 hover:border-border-strong hover:shadow-[0_12px_32px_-20px_rgba(15,18,17,0.2)] sm:p-6"
            >
              <ProjectCardVisual project={project} />

              <div className="mt-5 flex flex-1 flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    {project.category} · {project.context}
                  </span>
                  <span className="font-mono text-[10px] text-ink-muted">
                    {project.period}
                  </span>
                </div>

                <h3 className="mt-2 font-serif text-2xl font-medium tracking-tight text-ink transition-colors group-hover:text-accent">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-ink-muted">
                  {project.subtitle}
                </p>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">
                  {project.summary}
                </p>

                {/* Highlight Metrics */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.highlightMetrics.map((m) => (
                    <span
                      key={m}
                      className="rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent"
                    >
                      {m}
                    </span>
                  ))}
                </div>

                {/* Card footer */}
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <div className="flex items-center gap-3">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    )}
                    {project.links.writeup && (
                      <a
                        href={project.links.writeup}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
                      >
                        Write-up
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {!project.links.github && !project.links.writeup && (
                      <span className="font-mono text-[11px] text-ink-muted">
                        {project.statusLabel}
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
                    Case study
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
