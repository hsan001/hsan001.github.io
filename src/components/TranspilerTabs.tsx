import { useState, type KeyboardEvent } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  TRANSPILER_ARTIFACTS,
  TRANSPILER_META,
  type TranspilerTabId,
} from '../data/transpiler';

const ACCENT_BORDER: Record<'amber' | 'cobalt' | 'cyan', string> = {
  amber: 'border-accent-amber text-accent-amber',
  cobalt: 'border-accent-cobalt text-accent-cobalt',
  cyan: 'border-accent-cyan text-accent-cyan',
};

export function TranspilerTabs() {
  const [activeTab, setActiveTab] = useState<TranspilerTabId>('sigma');
  const [copied, setCopied] = useState(false);

  const current =
    TRANSPILER_ARTIFACTS.find((a) => a.id === activeTab) ?? TRANSPILER_ARTIFACTS[0];

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveTab(TRANSPILER_ARTIFACTS[(index + 1) % TRANSPILER_ARTIFACTS.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveTab(
        TRANSPILER_ARTIFACTS[
          (index - 1 + TRANSPILER_ARTIFACTS.length) % TRANSPILER_ARTIFACTS.length
        ].id
      );
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="transpiler"
      aria-labelledby="transpiler-heading"
      className="rounded-sm border border-border-subtle bg-bg-surface p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border-subtle pb-3">
        <h2
          id="transpiler-heading"
          className="text-xl font-semibold tracking-tight text-text-primary"
        >
          Detection-as-Code Transpiler Snapshot
        </h2>
        <span className="rounded-xs border border-border-subtle bg-bg-surface-elevated px-2 py-0.5 font-mono text-xs text-accent-cobalt tabular-nums">
          MEAN COMPILE: {TRANSPILER_META.compileMeanMs}
        </span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-text-secondary">
        Deterministic rule synthesized by <span className="font-mono text-text-primary">paste-engine</span>{' '}
        from a pruned Sysmon LotL chain (<span className="font-mono text-text-primary">winword.exe → cmd.exe</span>)
        and compiled to Splunk SPL and Microsoft Sentinel KQL via pySigma.
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {TRANSPILER_META.mitreTags.map((tag) => (
          <span
            key={tag}
            className="rounded-xs border border-border-subtle bg-bg-canvas px-2 py-0.5 font-mono text-xs text-accent-crimson"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* 3-tab toggle bar */}
      <div
        role="tablist"
        aria-label="SIEM transpiler output format"
        className="mt-4 flex flex-wrap gap-1.5 border-b border-border-subtle pb-3"
      >
        {TRANSPILER_ARTIFACTS.map((artifact, idx) => {
          const isSelected = artifact.id === activeTab;
          return (
            <button
              key={artifact.id}
              type="button"
              role="tab"
              id={`transpiler-tab-${artifact.id}`}
              aria-selected={isSelected}
              aria-controls="transpiler-code-panel"
              onClick={() => setActiveTab(artifact.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`rounded-xs border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                isSelected
                  ? `bg-bg-surface-elevated ${ACCENT_BORDER[artifact.accent]}`
                  : 'border-border-subtle bg-bg-canvas text-text-secondary hover:border-border-prominent hover:text-text-primary'
              }`}
            >
              {artifact.label}
            </button>
          );
        })}
      </div>

      {/* Code viewport */}
      <div
        id="transpiler-code-panel"
        role="tabpanel"
        aria-labelledby={`transpiler-tab-${current.id}`}
        className="mt-3 border border-border-subtle bg-bg-canvas rounded-none"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-bg-surface-elevated px-3 py-1.5">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="text-text-primary">{current.filename}</span>
            <span className="text-border-prominent" aria-hidden="true">|</span>
            <span className="text-text-secondary">{current.latencyNote}</span>
          </div>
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
                Copy
              </>
            )}
          </button>
        </div>

        <pre className="overflow-x-auto p-3.5 font-mono text-[13px] leading-relaxed text-text-primary">
          <code>{current.code}</code>
        </pre>
      </div>
    </section>
  );
}