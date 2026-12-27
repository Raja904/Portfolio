"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

interface CopyEmailButtonProps {
  email: string;
  variant?: "primary" | "secondary" | "inline";
  label?: string;
}

export function CopyEmailButton({
  email,
  variant = "secondary",
  label,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (variant === "primary") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-hover cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4" strokeWidth={2} />
            Copied {email}
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" strokeWidth={1.75} />
            {label ?? email}
          </>
        )}
      </button>
    );
  }

  if (variant === "inline") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary underline-offset-4 transition-colors hover:text-accent hover:underline cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-accent" strokeWidth={2} />
            <span className="text-accent">Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>{label ?? "Copy email"}</span>
          </>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-border-strong hover:bg-surface-muted cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-accent" strokeWidth={2} />
          <span className="text-accent">Copied to clipboard</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 text-ink-muted" strokeWidth={1.75} />
          <span>{label ?? email}</span>
        </>
      )}
    </button>
  );
}
