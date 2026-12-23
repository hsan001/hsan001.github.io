import { ShieldCheck } from 'lucide-react';
import { FRAMEWORKS, PROFILE } from '../data/profile';
import { PROJECTS, type PipelineProject } from '../data/projects';

interface TelemetryDeckProps {
  activeId: PipelineProject['id'];
  onSelect: (id: PipelineProject['id']) => void;
}

export function TelemetryDeck({ activeId, onSelect }: TelemetryDeckProps) {
  return (
    <aside aria-label="Benchmark audit and regulatory alignment" className="space-y-6">
      {/* Verified CI Audit Matrix */}
      <section
        aria-labelledby="audit-heading"
        className="rounded-sm border border-border-subtle bg-bg-surface p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border-subtle pb-3">
          <h2 id="audit-heading" className="text-xl font-semibold tracking-tight text-text-primary">
            Verified CI Audit Matrix
          </h2>
          <span className="inline-flex items-center gap-1.5 rounded-xs border border-accent-emerald bg-bg-surface-elevated px-2 py-0.5 font-mono text-xs font-semibold text-accent-emerald tabular-nums">
            <span className="h-1.5 w-1.5 bg-accent-emerald" aria-hidden="true" />
            {PROFILE.cumulativeCiTests.passed}/{PROFILE.cumulativeCiTests.total} PASS
          </span>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-text-secondary">
          Reproducible GitHub Actions CI &amp; <span className="font-mono text-text-primary">benchmarks/results.json</span>{' '}
          snapshots across all three repositories ({PROFILE.cumulativeCiTests.dockerUid}).
        </p>

        <div className="mt-3 overflow-x-auto border border-border-subtle rounded-none">
          <table className="w-full border-collapse text-left font-mono text-xs tabular-nums">
            <thead>
              <tr className="border-b border-border-subtle bg-bg-surface-elevated text-text-secondary">
                <th scope="col" className="px-2.5 py-2 font-medium">Engine</th>
                <th scope="col" className="px-2.5 py-2 font-medium">Rate</th>
                <th scope="col" className="px-2.5 py-2 font-medium">RAM</th>
                <th scope="col" className="px-2.5 py-2 font-medium">Tests</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle bg-bg-canvas">
              {PROJECTS.map((p) => {
                const isSelected = p.id === activeId;
                return (
                  <tr
                    key={p.id}
                    onClick={() => onSelect(p.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-bg-surface-elevated text-text-primary'
                        : 'text-text-secondary hover:bg-bg-surface'
                    }`}
                  >
                    <td className="px-2.5 py-2 font-medium text-text-primary">
                      <span
                        className={`mr-1.5 inline-block h-1.5 w-1.5 align-middle ${
                          isSelected ? 'bg-accent-cyan' : 'bg-accent-emerald'
                        }`}
                        aria-hidden="true"
                      />
                      {p.name}
                    </td>
                    <td className="px-2.5 py-2">{p.throughputEps}</td>
                    <td className="px-2.5 py-2">{p.peakRamMb}</td>
                    <td className="px-2.5 py-2 text-accent-emerald">
                      {p.testsPassed}/{p.testsTotal}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Regulatory Framework Alignment */}
      <section
        aria-labelledby="frameworks-heading"
        className="rounded-sm border border-border-subtle bg-bg-surface p-4 sm:p-5"
      >
        <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-3">
          <h2
            id="frameworks-heading"
            className="text-xl font-semibold tracking-tight text-text-primary"
          >
            Framework Alignment
          </h2>
          <ShieldCheck className="h-4 w-4 text-accent-emerald" aria-hidden="true" />
        </div>

        <p className="mt-3 text-xs leading-relaxed text-text-secondary">
          Architectural control mapping implemented across threat models, audit trails, and
          sovereign triage dossiers (engineering alignment, not third-party certification).
        </p>

        <div className="mt-3 space-y-2">
          {FRAMEWORKS.map((fw) => (
            <div
              key={fw.code}
              className="rounded-xs border border-border-subtle bg-bg-canvas p-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="font-mono text-xs font-semibold text-accent-emerald">
                  {fw.code}
                </span>
                <span className="font-mono text-[11px] text-text-secondary">{fw.scope}</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-text-secondary">{fw.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </aside>
  );
}