import { ExternalLink } from 'lucide-react';
import {
  CREDENTIALS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  STACK_GROUPS,
} from '../data/profile';

export function CredentialsDeck() {
  const earned = CREDENTIALS.filter((c) => c.status === 'earned');
  const inProgress = CREDENTIALS.filter((c) => c.status === 'in-progress');

  return (
    <section
      id="dossier"
      aria-labelledby="dossier-heading"
      className="rounded-sm border border-border-subtle bg-bg-surface p-4 sm:p-5 space-y-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border-subtle pb-3">
        <h2 id="dossier-heading" className="text-xl font-semibold tracking-tight text-text-primary">
          Candidate Profile Dossier
        </h2>
        <span className="font-mono text-xs text-text-secondary">{PROFILE.location}</span>
      </div>

      {/* Experience */}
      <div>
        <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-cyan">
          Experience
        </h3>
        <div className="mt-2 space-y-3">
          {EXPERIENCE.map((exp) => (
            <div
              key={`${exp.organization}-${exp.timeline}`}
              className="rounded-xs border border-border-subtle bg-bg-canvas p-3.5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="text-sm font-semibold text-text-primary">
                  {exp.role} · {exp.organization}
                </div>
                <span className="font-mono text-xs text-text-secondary tabular-nums">
                  {exp.timeline} ({exp.mode})
                </span>
              </div>
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-text-secondary">
                {exp.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-accent-cyan" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div>
        <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-cyan">
          Education
        </h3>
        <div className="mt-2 space-y-2.5">
          {EDUCATION.map((edu) => (
            <div
              key={edu.degree}
              className="rounded-xs border border-border-subtle bg-bg-canvas p-3.5"
            >
              <div className="text-sm font-semibold text-text-primary">{edu.degree}</div>
              <div className="mt-0.5 flex flex-wrap items-center justify-between gap-1 font-mono text-xs text-text-secondary">
                <span>{edu.institution}</span>
                <span className="tabular-nums">{edu.timeline}</span>
              </div>
              <ul className="mt-2 space-y-1 text-xs text-text-secondary">
                {edu.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-border-prominent" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Credentials: Earned vs In Progress */}
      <div>
        <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-cyan">
          Verified Credentials &amp; Active Tracks
        </h3>

        <div className="mt-2 space-y-2">
          {earned.map((c) => (
            <div
              key={c.name}
              className="flex flex-wrap items-start justify-between gap-2 rounded-xs border border-border-subtle bg-bg-canvas p-3"
            >
              <div>
                <div className="text-xs font-semibold text-text-primary">{c.name}</div>
                <div className="mt-0.5 font-mono text-[11px] text-text-secondary">
                  {c.issuer} · {c.date}
                </div>
              </div>
              <span className="rounded-xs border border-accent-emerald bg-bg-surface-elevated px-2 py-0.5 font-mono text-[11px] font-semibold text-accent-emerald">
                EARNED
              </span>
            </div>
          ))}

          {inProgress.map((c) => (
            <div
              key={c.name}
              className="flex flex-wrap items-start justify-between gap-2 rounded-xs border border-border-subtle bg-bg-canvas p-3"
            >
              <div>
                <div className="text-xs font-medium text-text-primary">{c.name}</div>
                <div className="mt-0.5 font-mono text-[11px] text-text-secondary">
                  {c.issuer} · {c.date}
                </div>
              </div>
              <span className="rounded-xs border border-accent-amber bg-bg-surface-elevated px-2 py-0.5 font-mono text-[11px] font-semibold text-accent-amber">
                IN PROGRESS
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Technical Stack */}
      <div>
        <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-cyan">
          Core Technical Stack
        </h3>
        <div className="mt-2 space-y-2.5">
          {STACK_GROUPS.map((group) => (
            <div key={group.category} className="rounded-xs border border-border-subtle bg-bg-canvas p-3">
              <div className="font-mono text-[11px] text-text-secondary">{group.category}</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-xs border border-border-subtle bg-bg-surface px-2 py-0.5 font-mono text-xs text-text-primary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Direct Links */}
      <div className="flex flex-wrap gap-2 border-t border-border-subtle pt-4">
        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xs border border-border-prominent bg-bg-surface-elevated px-3 py-1.5 font-mono text-xs text-text-primary hover:border-accent-cyan hover:text-accent-cyan transition-colors"
        >
          LinkedIn Profile
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xs border border-border-prominent bg-bg-surface-elevated px-3 py-1.5 font-mono text-xs text-text-primary hover:border-accent-cyan hover:text-accent-cyan transition-colors"
        >
          GitHub (hsan001)
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}