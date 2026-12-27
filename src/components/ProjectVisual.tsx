import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FileText,
  GitBranch,
  Globe,
  ScanText,
  Sparkles,
} from "lucide-react";
import type { ProjectItem, ProjectScreenshot } from "@/data/portfolio";

export function AchalInspectorPreview({
  screenshots,
}: {
  screenshots: ProjectScreenshot[];
}) {
  if (screenshots.length > 0) {
    return (
      <div className="overflow-hidden rounded-xl border border-border bg-surface-muted">
        <img
          src={screenshots[0].src}
          alt={screenshots[0].alt}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-bg shadow-[0_12px_36px_-20px_rgba(15,18,17,0.18)]">
      {/* Mini app chrome */}
      <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          </div>
          <span className="ml-2 font-mono text-[11px] text-ink-muted">
            engine.tryachal.com / trace-inspector
          </span>
        </div>
        <span className="rounded-full border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-medium text-accent">
          LangGraph · LangSmith
        </span>
      </div>

      {/* Split-pane trace inspector mock */}
      <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-12 sm:divide-x sm:divide-y-0">
        {/* Timeline column */}
        <div className="space-y-2.5 p-4 sm:col-span-7">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              Execution Timeline
            </span>
            <span className="font-mono text-[10px] text-ink-muted">
              6 steps · 4.2s
            </span>
          </div>

          <div className="space-y-2 pt-1">
            {[
              { name: "router_agent.classify", width: "36%", time: "0.4s", state: "ok" },
              { name: "retriever.pinecone_search", width: "58%", time: "0.8s", state: "ok" },
              { name: "tool.servicenow_lookup", width: "74%", time: "1.3s", state: "flagged" },
              { name: "response_synth.llm_call", width: "52%", time: "1.1s", state: "ok" },
              { name: "guardrail.output_check", width: "28%", time: "0.6s", state: "ok" },
            ].map((step) => (
              <div
                key={step.name}
                className={`rounded-lg border px-3 py-2 ${
                  step.state === "flagged"
                    ? "border-amber-500/40 bg-amber-500/8"
                    : "border-border bg-surface"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="truncate font-mono text-ink">
                    {step.name}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] text-ink-muted">
                    {step.time}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
                  <div
                    style={{ width: step.width }}
                    className={`h-full rounded-full ${
                      step.state === "flagged"
                        ? "bg-amber-500"
                        : "bg-accent/70"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Review pane */}
        <div className="flex flex-col justify-between gap-3 bg-surface p-4 sm:col-span-5">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              Flagged Issue
            </span>
            <div className="mt-2 rounded-lg border border-amber-500/35 bg-amber-500/8 p-3">
              <div className="flex items-center gap-1.5 text-xs font-medium text-ink">
                <AlertCircle className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                Stale tool argument
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-ink-secondary">
                Step 3 passed an empty ticket filter after retry. Linked input/output evidence attached for human review.
              </p>
            </div>
          </div>

          <div className="space-y-2 border-t border-border pt-3">
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center justify-center gap-1 rounded-md bg-accent px-2 py-1.5 text-[11px] font-medium text-accent-ink">
                <CheckCircle2 className="h-3 w-3" />
                Confirm
              </div>
              <div className="flex items-center justify-center rounded-md border border-border bg-bg px-2 py-1.5 text-[11px] font-medium text-ink-secondary">
                Dismiss
              </div>
            </div>
            <div className="flex items-center justify-between rounded-md border border-border bg-surface-muted px-2.5 py-1.5 font-mono text-[10px] text-ink-secondary">
              <span>→ Regression test draft</span>
              <span className="text-accent">Editable</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectCardVisual({ project }: { project: ProjectItem }) {
  if (project.screenshots.length > 0) {
    return (
      <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-border bg-surface-muted">
        <img
          src={project.screenshots[0].src}
          alt={project.screenshots[0].alt}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  if (project.diagramType === "quiz-pipeline") {
    const nodes = [
      { icon: FileText, label: "Upload", sub: "Any PDF" },
      { icon: ScanText, label: "Extract", sub: "Text & OCR" },
      { icon: Sparkles, label: "Generate", sub: "MCQs + Keys" },
      { icon: CheckCircle2, label: "Practice", sub: "Score & Save" },
    ];

    return (
      <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-lg border border-border bg-surface-muted bg-grid-subtle p-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            Product Workflow
          </span>
          <span className="rounded border border-accent-border bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] text-accent">
            AI Study SaaS
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {nodes.map((node, i) => {
            const Icon = node.icon;
            return (
              <div key={node.label} className="relative flex flex-col items-center">
                <div className="flex w-full flex-col items-center rounded-lg border border-border bg-surface px-2 py-2.5 shadow-[0_2px_8px_-4px_rgba(0,0,0,0.08)]">
                  <Icon className="h-4 w-4 text-accent" strokeWidth={1.75} />
                  <span className="mt-1.5 text-[11px] font-semibold text-ink">
                    {node.label}
                  </span>
                  <span className="font-mono text-[9px] text-ink-muted">
                    {node.sub}
                  </span>
                </div>
                {i < nodes.length - 1 && (
                  <ArrowRight className="pointer-events-none absolute -right-2.5 top-1/2 z-10 h-3 w-3 -translate-y-1/2 text-border-strong" />
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between border-t border-border/80 pt-2.5 font-mono text-[10px] text-ink-muted">
          <span>Google Sign-In · History</span>
          <span>Instant explanations</span>
        </div>
      </div>
    );
  }

  if (project.diagramType === "research-agent") {
    return (
      <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-lg border border-border bg-surface-muted bg-grid-subtle p-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            3-Node LangGraph Workflow
          </span>
          <span className="rounded border border-accent-border bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] text-accent">
            SSE · Langfuse
          </span>
        </div>

        <div className="grid grid-cols-3 items-center gap-2.5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-[10px] font-medium text-ink">
              <Globe className="h-3 w-3 shrink-0 text-accent" />
              Serper / DDG
            </div>
            <div className="flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-[10px] font-medium text-ink">
              <GitBranch className="h-3 w-3 shrink-0 text-accent" />
              GitHub API
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-lg border border-accent-border bg-accent-soft px-2 py-2.5 text-center">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="mt-1 text-[11px] font-semibold text-accent">
              ReAct Node
            </span>
            <span className="font-mono text-[9px] text-ink-secondary">
              4 async tools
            </span>
          </div>

          <div className="space-y-1.5 rounded-lg border border-border bg-surface p-2.5">
            <div className="font-mono text-[9px] uppercase tracking-wider text-accent">
              Cited Report
            </div>
            <div className="h-1.5 w-full rounded bg-border" />
            <div className="h-1.5 w-5/6 rounded bg-border" />
            <div className="h-1.5 w-2/3 rounded bg-border" />
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border/80 pt-2.5 font-mono text-[10px] text-ink-muted">
          <span>ContextVar failure injection</span>
          <span>Prometheus · Grafana</span>
        </div>
      </div>
    );
  }

  if (project.diagramType === "kmb-eval") {
    const metrics = [
      { label: "Calibration", value: "ECE" },
      { label: "Confidence", value: "Brier" },
      { label: "Self-Correct", value: "Δ Rate" },
      { label: "Free-Text", value: "Judge" },
    ];
    return (
      <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-lg border border-border bg-surface-muted bg-grid-subtle p-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            100-Point Eval Framework
          </span>
          <span className="rounded border border-accent-border bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] text-accent">
            Google DeepMind
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {metrics.map((m) => (
            <div
              key={m.value}
              className="rounded-lg border border-border bg-surface p-2.5 text-center"
            >
              <div className="font-mono text-xs font-semibold text-accent">
                {m.value}
              </div>
              <div className="mt-1 text-[10px] text-ink-muted">{m.label}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-border/80 pt-2.5 font-mono text-[10px] text-ink-muted">
          <span>235 synthetic samples</span>
          <span>9 frontier models</span>
        </div>
      </div>
    );
  }

  // NMT architecture preview
  return (
    <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-lg border border-border bg-surface-muted bg-grid-subtle p-5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
          From-Scratch Architectures
        </span>
        <span className="rounded border border-accent-border bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] text-accent">
          IIT Delhi · MISN Lab
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-lg border border-border bg-surface p-3">
          <div className="font-mono text-[10px] text-ink-muted">Seq2Seq</div>
          <div className="mt-1 text-xs font-semibold text-ink">
            BiLSTM + Bahdanau
          </div>
          <div className="mt-1.5 font-mono text-[10px] text-accent">
            BLEU 7.97 · CHRF 32.41
          </div>
        </div>
        <div className="rounded-lg border border-border bg-surface p-3">
          <div className="font-mono text-[10px] text-ink-muted">Transformers</div>
          <div className="mt-1 text-xs font-semibold text-ink">
            BERT (110M) · GPT (124M)
          </div>
          <div className="mt-1.5 font-mono text-[10px] text-accent">
            -24% degen · +0.59 BLEU
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border/80 pt-2.5 font-mono text-[10px] text-ink-muted">
        <span>200K parallel pairs</span>
        <span>PyTorch · W&amp;B</span>
      </div>
    </div>
  );
}
