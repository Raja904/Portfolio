"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { href: "#achal", label: "Current" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#writing", label: "Writing" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Brand */}
        <a
          href="#"
          className="flex items-center gap-2.5 text-ink transition-opacity hover:opacity-80"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-accent font-mono text-xs font-medium text-accent-ink">
            RK
          </span>
          <span className="font-semibold tracking-tight text-sm sm:text-[15px]">
            {PROFILE.name}
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink-secondary transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 text-sm font-medium text-ink-secondary transition-colors hover:text-ink sm:inline-flex"
          >
            Resume
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </a>

          <ThemeToggle />

          <a
            href="#contact"
            className="hidden items-center rounded-full bg-accent px-4 py-2 text-xs font-medium text-accent-ink transition-colors hover:bg-accent-hover sm:inline-flex"
          >
            Get in Touch
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-ink md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-border bg-surface px-5 py-4 md:hidden animate-fade-in">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-1 text-sm font-medium text-ink-secondary hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-3 border-t border-border pt-3">
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-border px-4 py-2 text-xs font-medium text-ink"
              >
                Resume
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center rounded-full bg-accent px-4 py-2 text-xs font-medium text-accent-ink"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
