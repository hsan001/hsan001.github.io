import { CTF_CHALLENGES, CTF_SUMMARY } from '../data/ctf';

export function CtfSection() {
  return (
    <section
      id="ctf"
      aria-labelledby="ctf-heading"
      className="rounded-sm border border-border-subtle bg-bg-surface p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border-subtle pb-3">
        <h2 id="ctf-heading" className="text-xl font-semibold tracking-tight text-text-primary">
          {CTF_SUMMARY.event}
        </h2>
        <span className="inline-flex items-center gap-1.5 rounded-xs border border-accent-emerald bg-bg-surface-elevated px-2.5 py-0.5 font-mono text-xs font-semibold text-accent-emerald tabular-nums">
          <span className="h-1.5 w-1.5 bg-accent-emerald" aria-hidden="true" />
          {CTF_SUMMARY.totalPoints} PTS · {CTF_SUMMARY.date}
        </span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-text-secondary">
        {CTF_SUMMARY.thresholdsCleared} across {CTF_SUMMARY.challengesSolved} technical challenges
        spanning packet forensics, Sysmon EVTX triage, OSINT geolocation, and binary reversing.
        Methodologies summarized below with flags withheld.
      </p>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {CTF_CHALLENGES.map((challenge) => (
          <article
            key={challenge.name}
            className="flex flex-col justify-between rounded-xs border border-border-subtle bg-bg-canvas p-3.5"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-text-primary">{challenge.name}</h3>
                <span className="shrink-0 rounded-xs border border-border-subtle bg-bg-surface-elevated px-1.5 py-0.5 font-mono text-xs text-accent-cyan tabular-nums">
                  +{challenge.points} pts
                </span>
              </div>

              <div className="mt-1 font-mono text-xs text-text-secondary">
                {challenge.category} · {challenge.tier}
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-text-secondary">
                {challenge.methodology}
              </p>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5 border-t border-border-subtle pt-2.5">
              {challenge.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-xs border border-border-subtle bg-bg-surface px-1.5 py-0.5 font-mono text-[11px] text-text-primary"
                >
                  {tool}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}