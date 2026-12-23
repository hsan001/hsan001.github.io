export interface MetricPair {
  label: string;
  value: string;
  note?: string;
}

export interface PipelineProject {
  id: 'soc-log-sentinel' | 'paste-engine' | 'sovereign-triage-ai';
  stage: number;
  stageLabel: string;
  name: string;
  shortRole: string;
  repoUrl: string;
  branch: string;
  ciWorkflow: string;
  ciDate: string;
  testsPassed: number;
  testsTotal: number;
  dockerUid: string;
  payloadOut?: string;
  throughputEps: string;
  peakRamMb: string;
  primaryLatency: string;
  summary: string;
  capabilities: string[];
  metrics: MetricPair[];
  benchmarkSource: string;
  snippetLang: string;
  snippetTitle: string;
  snippet: string;
}

export const PROJECTS: PipelineProject[] = [
  {
    id: 'soc-log-sentinel',
    stage: 1,
    stageLabel: 'STAGE 01 · STREAMING INGESTION',
    name: 'soc-log-sentinel',
    shortRole: 'Memory-Safe Log Parser & ATT&CK Layer Exporter',
    repoUrl: 'https://github.com/hsan001/soc-log-sentinel',
    branch: 'main',
    ciWorkflow: 'SOC Log Sentinel CI',
    ciDate: '2026-11-14',
    testsPassed: 41,
    testsTotal: 41,
    dockerUid: 'UID 10001',
    payloadOut: 'Normalized LogEntry Stream',
    throughputEps: '23,455 EPS',
    peakRamMb: '1.18 MB',
    primaryLatency: '21.46 ms p50',
    summary:
      'Generator-based multi-source log ingestion engine normalizing Windows Sysmon/EVTX JSON, Zeek network telemetry, Linux auth, and web proxy logs with ReDoS-hardened regex, null-byte scrubbing, and MITRE ATT&CK Navigator v4.5 JSON layer export.',
    capabilities: [
      'Sustained 23,455 EPS across 25,000 mixed attack/benign events in 1.07 s (11 active rules)',
      '100.0% Precision, Recall, and F1 (5,000 TP / 20,000 TN / 0 FP / 0 FN) in benchmark suite',
      'Sub-1.2 MB peak RAM via streaming generators tracked with Python tracemalloc',
      'STRIDE threat model + non-root multi-stage Dockerfile (UID 10001:10001)',
    ],
    metrics: [
      { label: 'Sustained Rate', value: '23,455 EPS', note: '25,000 mixed events' },
      { label: 'Peak Memory', value: '1.18 MB', note: 'Python tracemalloc' },
      { label: 'Batch Latency', value: '21.46 ms', note: 'p50 (p95: 24.63 ms)' },
      { label: 'Precision / F1', value: '100.0%', note: '0.0% FPR (41/41 tests)' },
    ],
    benchmarkSource: 'benchmarks/results.json · 2026-11-14 UTC',
    snippetLang: 'json',
    snippetTitle: 'benchmarks/results.json (verified snapshot)',
    snippet: `{
  "rules_loaded": 11,
  "total_events": 25000,
  "throughput_eps": 23454.79,
  "latency_p50_ms": 21.46,
  "latency_p95_ms": 24.63,
  "peak_memory_mb": 1.18,
  "precision_pct": 100.0,
  "recall_pct": 100.0,
  "fallout_fpr_pct": 0.0
}`,
  },
  {
    id: 'paste-engine',
    stage: 2,
    stageLabel: 'STAGE 02 · CAUSAL DAG & SIGMA',
    name: 'paste-engine',
    shortRole: 'Provenance-Aware Sysmon Triage & SIEM Compiler',
    repoUrl: 'https://github.com/hsan001/paste-engine',
    branch: 'main',
    ciWorkflow: 'PASTE CI',
    ciDate: '2026-11-14',
    testsPassed: 15,
    testsTotal: 15,
    dockerUid: 'UID 10001',
    payloadOut: 'Pruned Causal Subgraph',
    throughputEps: '20,552 EPS',
    peakRamMb: '8.63 MB',
    primaryLatency: '3.43 ms MTTT',
    summary:
      'Correlates Windows Sysmon EID 1 (process creation) and EID 3 (network egress) into a NetworkX causal DAG, isolates LotL attack chains via bidirectional ancestral pruning, and synthesizes Sigma v2 rules transpiled simultaneously to Splunk SPL and Sentinel KQL.',
    capabilities: [
      'Correlates 10,000 events (10,000 nodes / 9,982 edges) in 486.55 ms with O(V+E) cycle safety',
      '69.17% overall noise reduction (up to 70.0% on noisy enterprise stream, 100% benign suppression)',
      '3.43 ms end-to-end MTTT and 3.54 ms mean Sigma-to-SPL/KQL transpilation latency',
      '100.0% Precision, Recall, F1, and SIEM target coverage across 15/15 passing pytest cases',
    ],
    metrics: [
      { label: '10k DAG Rate', value: '20,552 EPS', note: '486.55 ms correlation' },
      { label: 'Mean Triage (MTTT)', value: '3.43 ms', note: 'End-to-end pipeline' },
      { label: 'Noise Reduction', value: '69.17%', note: 'Up to 70.0% noisy stream' },
      { label: 'Peak Memory', value: '8.63 MB', note: '15/15 tests passing' },
    ],
    benchmarkSource: 'benchmarks/results.json · 2026-11-14 UTC',
    snippetLang: 'json',
    snippetTitle: 'benchmarks/results.json (10k DAG + transpiler)',
    snippet: `{
  "dag_correlation_10k": {
    "nodes": 10000,
    "edges": 9982,
    "duration_ms": 486.55,
    "events_per_second": 20552.72,
    "peak_memory_mb": 8.63,
    "cycle_safe": true
  },
  "sigma_transpilation": {
    "mean_latency_ms": 3.54,
    "p50_latency_ms": 3.40,
    "p95_latency_ms": 5.08
  }
}`,
  },
  {
    id: 'sovereign-triage-ai',
    stage: 3,
    stageLabel: 'STAGE 03 · SOVEREIGN TRIAGE & GRC',
    name: 'sovereign-triage-ai',
    shortRole: 'Air-Gapped Sovereign Triage & DESC ISR Compliance',
    repoUrl: 'https://github.com/hsan001/sovereign-triage-ai',
    branch: 'main',
    ciWorkflow: 'S-TCAI Sovereign CI & Security Gate',
    ciDate: '2026-12-18',
    testsPassed: 52,
    testsTotal: 52,
    dockerUid: 'UID 10001',
    throughputEps: '15,598 EPS',
    peakRamMb: '15.77 MB',
    primaryLatency: '0.0527 ms p50',
    summary:
      'Air-gapped SOC triage engine built for UAE sovereign data residency. Binds Sysmon and Linux auditd telemetry to SHA-256 hashes, neutralizes OS PID-reuse cycles in O(1), enforces a pre-LLM prompt-injection firewall, and audits incidents against Dubai DESC ISR v2.0.',
    capabilities: [
      '15,598 EPS correlation with 0.0527 ms median per-event latency (p95: 0.0646 ms, p99: 0.0996 ms)',
      'Detected and neutralized 39 OS PID-reuse cycles while preserving strict DAG acyclicity',
      'Pre-LLM regex prompt-injection firewall + <untrusted_telemetry_sandbox> isolation on RFC1918/loopback',
      'Maps incidents to DESC ISR v2.0 (Domains 4, 5, 6, 8, 11, 13), UAE NESA IAS, PDPL, and Decree-Law 34/2021',
    ],
    metrics: [
      { label: 'Correlation Rate', value: '15,598 EPS', note: '10,000 Sysmon events' },
      { label: 'Median Latency', value: '0.0527 ms', note: 'p99: 0.0996 ms' },
      { label: 'Cycle Neutralizer', value: '39 / 39', note: 'O(1) PID-reuse safe' },
      { label: 'Peak Memory', value: '15.77 MB', note: '52/52 tests passing' },
    ],
    benchmarkSource: 'benchmarks/results.json · 2026-11-14 UTC',
    snippetLang: 'json',
    snippetTitle: 'benchmarks/results.json (PID-reuse fuzzing)',
    snippet: `{
  "workload": "Sysmon Process Lineage & PID Reuse Fuzzing",
  "throughput_events_per_sec": 15597.95,
  "latency_p50_ms": 0.0527,
  "latency_p95_ms": 0.0646,
  "latency_p99_ms": 0.0996,
  "peak_memory_mb": 15.77,
  "is_directed_acyclic_graph": true,
  "cycles_detected_and_neutralized": 39
}`,
  },
];