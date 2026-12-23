import type { KeyboardEvent } from 'react';
import type { PipelineProject } from '../data/projects';

interface PipelineFlowProps {
  projects: PipelineProject[];
  activeId: PipelineProject['id'];
  onSelect: (id: PipelineProject['id']) => void;
}

export function PipelineFlow({ projects, activeId, onSelect }: PipelineFlowProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = projects[(index + 1) % projects.length];
      onSelect(next.id);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = projects[(index - 1 + projects.length) % projects.length];
      onSelect(prev.id);
    }
  };

  return (
    <section
      id="pipeline"
      aria-labelledby="pipeline-heading"
      className="rounded-sm border border-border-subtle bg-bg-surface p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border-subtle pb-3">
        <h2 id="pipeline-heading" className="text-xl font-semibold tracking-tight text-text-primary">
          Closed-Loop Detection &amp; Triage Pipeline
        </h2>
        <span className="inline-flex items-center gap-1.5 rounded-xs border border-border-subtle bg-bg-surface-elevated px-2 py-0.5 font-mono text-xs text-accent-cyan tabular-nums">
          <span className="h-1.5 w-1.5 bg-accent-cyan" aria-hidden="true" />
          SELECT STAGE (← / →)
        </span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-text-secondary">
        Three interoperable Python engines forming an end-to-end telemetry workflow: streaming
        normalization, NetworkX causal DAG correlation with Sigma compilation, and air-gapped
        sovereign triage. Select a node to inspect its CI benchmark snapshot.
      </p>

      <div
        role="tablist"
        aria-label="Pipeline architecture stages"
        className="mt-4 flex flex-col gap-2"
      >
        {projects.map((project, idx) => {
          const isSelected = project.id === activeId;
          return (
            <div key={project.id} className="flex flex-col">
              <button
                type="button"
                role="tab"
                id={`stage-tab-${project.id}`}
                aria-selected={isSelected}
                aria-controls="stage-detail-panel"
                onClick={() => onSelect(project.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`w-full rounded-sm border p-3.5 text-left transition-colors ${
                  isSelected
                    ? 'border-accent-cyan bg-bg-surface-elevated'
                    : 'border-border-subtle bg-bg-canvas hover:border-border-prominent'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-block h-2 w-2 ${
                        isSelected ? 'bg-accent-cyan' : 'bg-accent-emerald'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs font-semibold text-accent-cyan tabular-nums">
                      STAGE 0{project.stage}
                    </span>
                    <span className="font-mono text-sm font-semibold text-text-primary">
                      {project.name}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-xs border border-border-subtle bg-bg-surface px-2 py-0.5 font-mono text-xs text-accent-emerald tabular-nums">
                    <span className="h-1.5 w-1.5 bg-accent-emerald" aria-hidden="true" />
                    {project.testsPassed}/{project.testsTotal} PASS
                  </span>
                </div>

                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-text-secondary">{project.shortRole}</span>
                  <div className="flex flex-wrap items-center gap-3 font-mono text-text-primary tabular-nums">
                    <span>{project.throughputEps}</span>
                    <span className="text-border-prominent" aria-hidden="true">|</span>
                    <span>{project.peakRamMb} RAM</span>
                    <span className="text-border-prominent" aria-hidden="true">|</span>
                    <span className="text-accent-cyan">{project.primaryLatency}</span>
                  </div>
                </div>
              </button>

              {project.payloadOut && (
                <div className="flex items-center gap-2 py-1.5 pl-4" aria-hidden="true">
                  <svg width="16" height="24" viewBox="0 0 16 24" className="shrink-0">
                    <line x1="8" y1="0" x2="8" y2="17" stroke="#06b6d4" strokeWidth="1.5" />
                    <polygon points="4,16 12,16 8,23" fill="#06b6d4" />
                  </svg>
                  <span className="rounded-xs border border-border-subtle bg-bg-canvas px-2 py-0.5 font-mono text-xs text-text-secondary">
                    ◆ {project.payloadOut}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}