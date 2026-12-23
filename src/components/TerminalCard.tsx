import { useState } from 'react';
import { Check, Copy, ExternalLink, GitBranch, Lock } from 'lucide-react';
import type { PipelineProject } from '../data/projects';

interface TerminalCardProps {
  project: PipelineProject;
}

export function TerminalCard({ project }: TerminalCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(project.snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="stage-detail-panel"
      role="tabpanel"
      aria-labelledby={`stage-tab-${project.id}`}
      className="rounded-sm border border-border-subtle bg-bg-surface"
    >
      {/* Unix-style top ribbon */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-bg-surface-elevated px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <h3 className="text-base font-semibold text-text-primary">{project.name}</h3>
          <span className="inline-flex items-center gap-1 rounded-xs border border-border-subtle bg-bg-surface px-2 py-0.5 font-mono text-xs text-text-secondary">
            <GitBranch className="h-3 w-3 text-accent-cyan" aria-hidden="true" />
            {project.branch}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-xs border border-border-subtle bg-bg-surface px-2 py-0.5 font-mono text-xs text-accent-emerald tabular-nums">
            <span className="h-1.5 w-1.5 bg-accent-emerald" aria-hidden="true" />
            {project.testsPassed}/{project.testsTotal} PASS
          </span>
          <span className="inline-flex items-center gap-1 rounded-xs border border-border-subtle bg-bg-surface px-2 py-0.5 font-mono text-xs text-text-secondary">
            <Lock className="h-3 w-3 text-accent-amber" aria-hidden="true" />
            {project.dockerUid}
          </span>
        </div>

        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xs border border-border-prominent bg-bg-surface px-2.5 py-1 font-mono text-xs text-text-primary hover:border-accent-cyan hover:text-accent-cyan transition-colors"
        >
          View Repository
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>

      <div className="p-4 sm:p-5">
        <p className="text-sm leading-relaxed text-text-secondary">{project.summary}</p>

        {/* Tabular KPI strip */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xs border border-border-subtle bg-bg-canvas p-2.5"
            >
              <div className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">
                {m.label}
              </div>
              <div className="mt-1 font-mono text-base font-semibold text-text-primary tabular-nums">
                {m.value}
              </div>
              {m.note && (
                <div className="mt-0.5 font-mono text-[11px] text-text-secondary">{m.note}</div>
              )}
            </div>
          ))}
        </div>

        {/* Capabilities */}
        <ul className="mt-4 space-y-1.5 text-sm text-text-primary">
          {project.capabilities.map((cap) => (
            <li key={cap} className="flex items-start gap-2">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent-cyan"
                aria-hidden="true"
              />
              <span className="leading-relaxed text-text-secondary">{cap}</span>
            </li>
          ))}
        </ul>

        {/* Raw JSON benchmark viewport */}
        <div className="mt-4 border border-border-subtle bg-bg-canvas rounded-none">
          <div className="flex items-center justify-between gap-2 border-b border-border-subtle bg-bg-surface-elevated px-3 py-1.5">
            <span className="font-mono text-xs text-text-secondary">
              {project.snippetTitle} · <span className="text-accent-emerald">CI {project.ciDate}</span>
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-xs border border-border-subtle bg-bg-surface px-2 py-0.5 font-mono text-xs text-text-secondary hover:border-accent-cyan hover:text-text-primary transition-colors"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-accent-emerald" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  Copy JSON
                </>
              )}
            </button>
          </div>
          <pre className="overflow-x-auto p-3 font-mono text-[13px] leading-relaxed text-text-primary tabular-nums">
            <code>{project.snippet}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}