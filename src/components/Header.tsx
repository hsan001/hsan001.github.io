import { ExternalLink, Mail, Terminal } from 'lucide-react';
import { PROFILE } from '../data/profile';

const NAV_LINKS = [
  { href: '#pipeline', label: 'Pipeline' },
  { href: '#transpiler', label: 'Transpiler' },
  { href: '#ctf', label: 'CTF' },
  { href: '#dossier', label: 'Dossier' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-bg-canvas">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 xl:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-text-primary hover:text-accent-cyan transition-colors"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-xs border border-border-prominent bg-bg-surface-elevated text-accent-cyan">
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="font-mono text-xs font-semibold tracking-tight">
            {PROFILE.handle}
            <span className="text-text-secondary"> :: soc-appsec</span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-1 sm:gap-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-xs px-2.5 py-1 font-mono text-xs text-text-secondary hover:bg-bg-surface-elevated hover:text-text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xs border border-border-subtle bg-bg-surface px-2.5 py-1 font-mono text-xs text-text-primary hover:border-border-prominent hover:bg-bg-surface-elevated transition-colors"
          >
            GitHub
            <ExternalLink className="h-3 w-3 text-text-secondary" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 rounded-xs border border-accent-cyan bg-accent-cyan px-2.5 py-1 font-mono text-xs font-semibold text-bg-canvas hover:opacity-90 transition-opacity"
          >
            <Mail className="h-3 w-3" aria-hidden="true" />
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}