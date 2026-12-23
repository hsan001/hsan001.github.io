# Mohammad Hassan Jalal — SOC Detection & AppSec Portfolio

Static dark-mode engineering portfolio deployed at **https://hsan001.github.io/**.

## Showcased Open-Source Pipeline
- [`soc-log-sentinel`](https://github.com/hsan001/soc-log-sentinel) — Memory-safe streaming log ingestion & MITRE ATT&CK Navigator v4.5 layer exporter (23,455 EPS, 1.18 MB RAM, 41/41 tests)
- [`paste-engine`](https://github.com/hsan001/paste-engine) — Provenance-aware Sysmon causal DAG & Sigma v2-to-SPL/KQL transpiler (20,552 EPS, 3.43 ms MTTT, 69.17% noise reduction, 15/15 tests)
- [`sovereign-triage-ai`](https://github.com/hsan001/sovereign-triage-ai) — Air-gapped sovereign SOC triage, O(1) PID-reuse cycle neutralizer & Dubai DESC ISR v2.0 compliance engine (15,598 EPS, 0.0527 ms median latency, 52/52 tests)

## Stack & Security Hygiene
- Vite + React + TypeScript + Tailwind CSS v4 (100% static output)
- Self-hosted `Inter` and `JetBrains Mono` fonts via `@fontsource` (zero third-party font CDNs)
- Strict production Content Security Policy injected at build time

## Local Commands

    npm ci
    npm run dev
    npm run build
    npm run preview