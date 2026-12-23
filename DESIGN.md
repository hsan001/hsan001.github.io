---
name: "Tactical SOC & AppSec Engineering Portfolio"
description: "High-density dark-mode design system for sovereign security telemetry, DAG provenance, and verified detection engineering."
colors:
  bg-canvas: "#090d16"
  bg-surface: "#0e1525"
  bg-surface-elevated: "#151f35"
  border-subtle: "#1c2842"
  border-prominent: "#2d3f66"
  text-primary: "#f1f5f9"
  text-secondary: "#94a3b8"
  text-muted: "#64748b"
  accent-cyan: "#06b6d4"
  accent-emerald: "#10b981"
  accent-amber: "#f59e0b"
  accent-crimson: "#ef4444"
  accent-cobalt: "#3b82f6"
typography:
  display:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  heading:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  mono:
    fontFamily: "JetBrains Mono, Fira Code, monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0em"
rounded:
  none: "0px"
  xs: "2px"
  sm: "4px"
  md: "6px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  card-terminal:
    backgroundColor: "{colors.bg-surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.xs}"
    padding: "16px"
  card-terminal-elevated:
    backgroundColor: "{colors.bg-surface-elevated}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.xs}"
    padding: "20px"
  button-primary:
    backgroundColor: "{colors.accent-cyan}"
    textColor: "{colors.bg-canvas}"
    rounded: "{rounded.xs}"
    padding: "8px 16px"
  button-secondary:
    backgroundColor: "{colors.bg-surface-elevated}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.xs}"
    padding: "8px 16px"
  badge-verified:
    backgroundColor: "{colors.bg-surface-elevated}"
    textColor: "{colors.accent-emerald}"
    rounded: "{rounded.xs}"
    padding: "2px 8px"
  badge-alert:
    backgroundColor: "{colors.bg-surface-elevated}"
    textColor: "{colors.accent-crimson}"
    rounded: "{rounded.xs}"
    padding: "2px 8px"
---

# Tactical SOC & AppSec Engineering Portfolio Design Blueprint

## Overview

### Purpose & Audience
This blueprint establishes the visual authority, interaction patterns, and design tokens for the engineering portfolio of **Mohammad Hassan Jalal** (Security Detection Engineer & Applied Cybersecurity Researcher, Dubai, UAE). The interface targets Principal Detection Engineers, Security Directors, SOC Managers, and Technical Reviewers evaluating production-grade telemetry systems, AppSec rigor, and regional GRC compliance (Dubai DESC ISR v2.0 / UAE NESA).

### Design Philosophy: Tactical Brutalism & High-Density Telemetry
- **Mode: Experience & Persuade.** The visitor is positioned inside a functional Security Operations command deck. The interface recedes; live verifiable engineering artifacts, causal graph topologies, and reproducible telemetry benchmarks take center stage.
- **Zero Cosmetic Fluff:** No generic SaaS gradients, no floating decorative glass blobs, no arbitrary animations, and no soft-edged rounded cards. Every element mirrors the precision of a high-throughput network analyzer or hardened SIEM console.
- **Verifiable Ground Truth:** Every displayed metric reflects live, reproducible GitHub Actions CI benchmarks:
  - Cumulative CI suite: **108 / 108 automated pytest test cases passing** across all engines under non-root Docker (`UID 10001:10001`).
  - **soc-log-sentinel**: 23,455 EPS sustained ingestion across 25,000 mixed events, 1.18 MB peak RAM, 41/41 passing tests, MITRE ATT&CK Navigator v4.5 JSON layer export.
  - **paste-engine**: 20,552 EPS causal graph correlation in 486.55 ms, 3.43 ms MTTT, 69.17% net noise reduction, 8.63 MB peak RAM, 15/15 passing tests, dynamic Sigma v2 to Splunk SPL and Sentinel KQL compilation.
  - **sovereign-triage-ai**: 15,598 EPS air-gapped triage, 0.0527 ms median latency, 15.77 MB peak RAM, 52/52 passing tests, $O(1)$ cycle neutralization (#cycle_N) for 39 OS PID reuses, pre-LLM regex prompt-injection firewall, Dubai DESC ISR v2.0 compliance dossier.

---

## Colors

### Tactical Palette Tokens
The color architecture relies on a deep obsidian command ground contrasted with high-legibility foregrounds and purposeful tactical signals.

| Role | Token Slug | Hex Value | Semantic Purpose & Usage |
|---|---|---|---|
| **Canvas** | `bg-canvas` | `#090d16` | Main background: deep, non-reflective obsidian command ground. |
| **Surface** | `bg-surface` | `#0e1525` | Base container and panel surface: high-contrast dark slate. |
| **Elevated** | `bg-surface-elevated` | `#151f35` | Active terminal cards, header bars, and interactive modules. |
| **Subtle Border** | `border-subtle` | `#1c2842` | Default structural wireframes and 1px container dividers. |
| **Prominent Border** | `border-prominent` | `#2d3f66` | Active focus rings, selected pipeline stages, and hover boundaries. |
| **Primary Text** | `text-primary` | `#f1f5f9` | High-contrast technical copy, headings, and primary metrics (Contrast > 14:1). |
| **Secondary Text** | `text-secondary` | `#94a3b8` | Supporting architectural notes, labels, and metadata. |
| **Muted Text** | `text-muted` | `#64748b` | Timestamps, inactive tabs, and telemetry stream indexes. |
| **Signal Emerald** | `accent-emerald` | `#10b981` | CI Verified (108/108 passing), 100% Precision/Recall/F1, DESC ISR compliance. |
| **Telemetry Cyan** | `accent-cyan` | `#06b6d4` | Live streaming events, NetworkX DAG node edges, Sysmon EID 3 connections. |
| **Alert Amber** | `accent-amber` | `#f59e0b` | Triage flags, heuristic warnings, and noise pruning boundaries. |
| **Incident Crimson** | `accent-crimson` | `#ef4444` | Adversarial attacks, prompt-injection containment, and critical CVEs. |
| **SIEM Cobalt** | `accent-cobalt` | `#3b82f6` | Splunk SPL and Microsoft Sentinel KQL compilation rules. |

---

## Typography

### Hierarchy & Pairing
- **Technical Display & Body:** `Inter, -apple-system, BlinkMacSystemFont, sans-serif`  
  Selected for its neutral, Swiss-style architectural clarity and uncompromised legibility at micro sizes.
- **Tactical Monospace:** `JetBrains Mono, Fira Code, monospace`  
  Applied strictly to code blocks, Sigma rules, SPL/KQL transpiler tabs, packet logs, and numerical benchmark callouts.

### Typographic Scales
- **Display (Hero Headline):** `2.25rem` (`36px`), Weight `700`, Line Height `1.2`, Tracking `-0.02em`.
- **Section Heading:** `1.25rem` (`20px`), Weight `600`, Line Height `1.3`, Tracking `-0.01em`.
- **Panel / Card Title:** `1.0rem` (`16px`), Weight `600`, Line Height `1.4`, Tracking `0em`.
- **Body Technical Text:** `0.9375rem` (`15px`), Weight `400`, Line Height `1.6`, Tracking `0em` (Measure: 65–75ch).
- **Monospace Telemetry & Metrics:** `0.8125rem` (`13px`), Weight `500`, Line Height `1.5`, Tabular Numerals enabled.

---

## Layout

### Grid System & Density
- **Viewport Layout:** 12-column tactical telemetry grid with fixed `16px` (mobile), `24px` (tablet), and `32px` (desktop $\ge$ 1280px) margins.
- **Content Max-Width:** `1280px` centered canvas, leaving clean operator gutters.
- **Telemetry Split-Pane:**
  - **Left Stream (7 cols / 58%):** Closed-loop 3-stage pipeline architecture, live DAG causal graph visualization, and interactive transpiler terminal.
  - **Right Telemetry Deck (5 cols / 42%):** Live benchmark audit meters, test execution passes (108/108), compliance mapping (DESC ISR / ISO 27001), and candidate profile dossier.

### Three-Stage Pipeline Architecture Flow
Visual flow follows the exact execution sequence established in the workspace:
1. `Stage 1 [soc-log-sentinel]`: Streaming Memory-Safe Parser $\to$ MITRE ATT&CK Navigator v4.5.
2. `Stage 2 [paste-engine]`: Multi-Telemetry Causal DAG $\to$ Bidirectional Pruner $\to$ Sigma Compiler (SPL/KQL).
3. `Stage 3 [sovereign-triage-ai]`: PID Neutralizer $\to$ Prompt-Injection Firewall $\to$ Air-Gapped Triage & DESC Dossier.

---

## Elevation & Depth

### Structural Elevation Rules
- **No Drop Shadows:** No diffuse zero-offset colored halos or soft blurred box-shadows. Depth is established purely through surface luminance steps:
  - Base Floor: `bg-canvas` (`#090d16`)
  - Structural Panels: `bg-surface` (`#0e1525`)
  - Elevated Terminal Windows: `bg-surface-elevated` (`#151f35`)
- **Single 1px Stroke Containment:** Every card, terminal block, and telemetry badge declares a single crisp 1px border (`#1c2842`).
- **Active Edge Signaling:** Selected pipeline nodes or focused input fields use a crisp 1px border highlight (`#06b6d4` for telemetry, `#10b981` for verified CI), avoiding glow bleed.

---

## Shapes

### Geometric Hardening
- **Corner Radii:**
  - `rounded-none` (`0px`): Raw log output viewports, data tables, code viewports.
  - `rounded-xs` (`2px`): Telemetry badges, interactive buttons, status tags, toggle pills.
  - `rounded-sm` (`4px`): Main terminal containers, stage panels, and HUD cards.
  - **Banned:** `rounded-lg`, `rounded-xl`, `rounded-full` (pills are banned for cards; rounded bubbles destroy tactical utility).
- **Status Dots & Edge Anchors:**
  - Solid geometric squares (`6px × 6px`) or diamonds (`◆`) with high-contrast signal fills.

---

## Components

### 1. Terminal HUD Card
- Container for repository deep dives and code artifacts.
- Header bar features a Unix-style top ribbon: Title in `Inter 600`, repository branch (`main`), CI badge (`● 108/108 PASS`), and non-root tag (`UID 10001`).
- Dark monospace interior with syntax highlighting for Python, Sigma YAML, Splunk SPL, and Sentinel KQL.

### 2. Pipeline Stage Node
- Displays Stage Number, Repository Name, Throughput Meter (EPS), and Memory Footprint.
- Connectors between stages are rendered as high-contrast directed SVG lines with Cyan arrowheads and causal payload labels (`Normalized LogEntry Stream`, `Causal Subgraph`).

### 3. Transpiler Code Switcher
- A 3-tab toggle (`Sigma v2`, `Splunk SPL`, `Microsoft Sentinel KQL`) executing live string comparisons.
- Renders Sigma rule source alongside the real-time generated 3.54 ms query equivalent.

### 4. Telemetry Metric HUD
- Clean tabular key-value blocks pairing bold tabular numbers (`23,455 EPS`, `3.43 ms MTTT`, `15.77 MB RAM`) with monospace muted descriptions.
- Zero decorative sparklines or animated radial spinners; numbers are authoritative and unadorned.

### 5. Regulatory Compliance Pill
- Structured badge referencing governing cybersecurity frameworks:
  - `DESC ISR v2.0` (Domains 4, 5, 6, 8, 11, 13)
  - `UAE NESA IAS`
  - `ISO/IEC 27001:2022`
  - `UAE Cybercrimes Law No. 34/2021`

---

## Do's and Don'ts

### Do's
- **DO enforce verified benchmarks only:** Every number on screen must match `candidate_profile.py` and the repository benchmark results (`108/108 tests`, `23,455 EPS`, `20,552 EPS`, `15,598 EPS`).
- **DO use monospace exclusively for data:** Reserve `JetBrains Mono` for code, terminal output, performance figures, hashes, and Sigma syntax.
- **DO declare elevation with single 1px borders:** Rely on `#1c2842` borders and `#151f35` surface steps for containment.
- **DO maintain strict WCAG AAA contrast:** Ensure all readable text on dark surfaces exceeds 7:1 contrast ratio.
- **DO prioritize keyboard navigation:** Ensure full tab and arrow navigation across tabs, code views, and stage nodes.

### Don'ts
- **DON'T use gradient text:** Never apply `linear-gradient` to headings or titles. Emphasis is achieved solely through font weight and size.
- **DON'T add kickers or eyebrows above headings:** Let headings speak directly with authority.
- **DON'T use glassmorphism or backdrop-blur decoration:** Avoid blurred background cards; keep surfaces opaque and legible.
- **DON'T invent fake certifications or unverified metrics:** Strictly exclude CompTIA Security+ and course codes per candidate integrity guidelines.
- **DON'T use rounded pill cards or bubbly shadows:** Maintain tight 2px–4px geometry throughout.
