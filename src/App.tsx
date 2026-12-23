import { useState } from 'react';
import { ExternalLink, Mail } from 'lucide-react';
import { Header } from './components/Header';
import { PipelineFlow } from './components/PipelineFlow';
import { TerminalCard } from './components/TerminalCard';
import { TranspilerTabs } from './components/TranspilerTabs';
import { CtfSection } from './components/CtfSection';
import { TelemetryDeck } from './components/TelemetryDeck';
import { CredentialsDeck } from './components/CredentialsDeck';
import { PROFILE } from './data/profile';
import { PROJECTS, type PipelineProject } from './data/projects';
import { CTF_SUMMARY } from './data/ctf';

export default function App() {
  const [activeStageId, setActiveStageId] = useState<PipelineProject['id']>('sovereign-triage-ai');
  const activeProject = PROJECTS.find((p) => p.id === activeStageId) ?? PROJECTS[0];

  return (
    <div id="top" className="min-h-screen bg-bg-canvas text-text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xs focus:border focus:border-accent-cyan focus:bg-bg-surface-elevated focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-text-primary"
      >
        Skip to main content
      </a>

      <Header />

      <main
        id="main-content"
        className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8 xl:px-8"
      >
        {/* Hero Command Deck */}
        <section
          aria-labelledby="hero-heading"
          className="grid grid-cols-1 gap-6 rounded-sm border border-border-subtle bg-bg-surface p-5 sm:p-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <h1
              id="hero-heading"
              className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl"
            >
              {PROFILE.name}
            </h1>
            <p className="mt-1.5 font-mono text-sm text-accent-cyan">
              {PROFILE.role} · {PROFILE.subrole}
            </p>
            <p className="mt-3 max-w-[70ch] text-[15px] leading-relaxed text-text-secondary">
              {PROFILE.summary}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xs bg-accent-cyan px-4 py-2 font-mono text-xs font-semibold text-bg-canvas hover:opacity-90 transition-opacity"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xs border border-border-prominent bg-bg-surface-elevated px-3.5 py-2 font-mono text-xs text-text-primary hover:border-accent-cyan transition-colors"
              >
                GitHub Repositories
                <ExternalLink className="h-3.5 w-3.5 text-text-secondary" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xs border border-border-prominent bg-bg-surface-elevated px-3.5 py-2 font-mono text-xs text-text-primary hover:border-accent-cyan transition-colors"
              >
                LinkedIn
                <ExternalLink className="h-3.5 w-3.5 text-text-secondary" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Hero Telemetry HUD */}
          <div className="grid grid-cols-2 gap-2.5 lg:col-span-5">
            <div className="rounded-xs border border-border-subtle bg-bg-canvas p-3.5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">
                Automated CI Suite
              </div>
              <div className="mt-1.5 font-mono text-2xl font-semibold text-accent-emerald tabular-nums">
                {PROFILE.cumulativeCiTests.passed}/{PROFILE.cumulativeCiTests.total}
              </div>
              <div className="mt-1 font-mono text-[11px] text-text-secondary">
                pytest passing · {PROFILE.cumulativeCiTests.dockerUid}
              </div>
            </div>

            <div className="rounded-xs border border-border-subtle bg-bg-canvas p-3.5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">
                Peak Ingestion Rate
              </div>
              <div className="mt-1.5 font-mono text-2xl font-semibold text-accent-cyan tabular-nums">
                23,455 EPS
              </div>
              <div className="mt-1 font-mono text-[11px] text-text-secondary">
                soc-log-sentinel · 1.18 MB RAM
              </div>
            </div>

            <div className="rounded-xs border border-border-subtle bg-bg-canvas p-3.5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">
                Causal Triage Speed
              </div>
              <div className="mt-1.5 font-mono text-2xl font-semibold text-text-primary tabular-nums">
                3.43 ms
              </div>
              <div className="mt-1 font-mono text-[11px] text-text-secondary">
                paste-engine MTTT · 69.17% pruning
              </div>
            </div>

            <div className="rounded-xs border border-border-subtle bg-bg-canvas p-3.5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">
                BPN UAE Hiring CTF
              </div>
              <div className="mt-1.5 font-mono text-2xl font-semibold text-accent-amber tabular-nums">
                {CTF_SUMMARY.totalPoints} pts
              </div>
              <div className="mt-1 font-mono text-[11px] text-text-secondary">
                4 solves · Forensics, OSINT, Rev
              </div>
            </div>
          </div>
        </section>

        {/* Main 12-Col Tactical Split-Pane (7 / 5 on Desktop) */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <PipelineFlow
              projects={PROJECTS}
              activeId={activeStageId}
              onSelect={setActiveStageId}
            />
            <TerminalCard project={activeProject} />
            <TranspilerTabs />
            <CtfSection />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <TelemetryDeck activeId={activeStageId} onSelect={setActiveStageId} />
            <CredentialsDeck />
          </div>
        </div>
      </main>

      <footer className="mt-10 border-t border-border-subtle bg-bg-surface">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-4 py-4 font-mono text-xs text-text-secondary sm:px-6 xl:px-8">
          <span>
            {PROFILE.name} · {PROFILE.location}
          </span>
          <span>Static build · Self-hosted fonts · Verified CI benchmark snapshots</span>
        </div>
      </footer>
    </div>
  );
}