export type TranspilerTabId = 'sigma' | 'spl' | 'kql';

export interface TranspilerArtifact {
  id: TranspilerTabId;
  label: string;
  badge: string;
  accent: 'amber' | 'cobalt' | 'cyan';
  filename: string;
  latencyNote: string;
  code: string;
}

export const TRANSPILER_META = {
  ruleId: 'b4349038-55b0-5b8e-94dd-e570cf3698b0',
  title: 'Suspicious cmd.exe Spawned by winword.exe (PowerShell Download Cradle)',
  mitreTags: ['T1059.001', 'T1071.001', 'Execution', 'Command & Control'],
  sourceRepo: 'paste-engine/rules/sigma_auto_rule.yml',
  compileMeanMs: '3.54 ms',
  compileP50Ms: '3.40 ms',
  compileP95Ms: '5.08 ms',
} as const;

export const TRANSPILER_ARTIFACTS: TranspilerArtifact[] = [
  {
    id: 'sigma',
    label: 'Sigma v2 YAML',
    badge: 'SOURCE RULE',
    accent: 'amber',
    filename: 'paste-engine/rules/sigma_auto_rule.yml',
    latencyNote: 'Synthesized from pruned Sysmon EID 1 + EID 3 subgraph',
    code: `title: Suspicious cmd.exe Spawned by winword.exe (Command and Scripting Interpreter: PowerShell)
id: b4349038-55b0-5b8e-94dd-e570cf3698b0
status: experimental
author: Mohammad Hassan Jalal (PASTE Autonomous Engine)
date: '2026-11-09'
tags:
  - attack.execution
  - attack.t1059.001
  - attack.command_and_control
  - attack.t1071.001
logsource:
  category: process_creation
  product: windows
detection:
  selection_parent:
    ParentImage|endswith:
      - '\\winword.exe'
  selection_child:
    Image|endswith:
      - '\\cmd.exe'
  selection_flags:
    CommandLine|contains:
      - 'invoke-webrequest'
      - 'Invoke-WebRequest'
      - '-Uri'
      - 'http://192.168.1.50/payload.exe'
  condition: selection_parent and selection_child and selection_flags
level: high`,
  },
  {
    id: 'spl',
    label: 'Splunk SPL',
    badge: 'PYSIGMA TARGET',
    accent: 'cobalt',
    filename: 'compiled_output.spl',
    latencyNote: 'Compiled in 3.54 ms mean (p50: 3.40 ms)',
    code: `index=windows sourcetype="XmlWinEventLog:Microsoft-Windows-Sysmon/Operational" EventCode=1
ParentImage="*\\\\winword.exe"
Image="*\\\\cmd.exe"
(CommandLine="*invoke-webrequest*" OR CommandLine="*Invoke-WebRequest*" OR CommandLine="*-Uri*" OR CommandLine="*http://192.168.1.50/payload.exe*")
| table _time host User ParentImage Image CommandLine ProcessGuid
| sort - _time`,
  },
  {
    id: 'kql',
    label: 'Microsoft Sentinel KQL',
    badge: 'PYSIGMA TARGET',
    accent: 'cyan',
    filename: 'compiled_output.kql',
    latencyNote: 'Compiled in 3.54 ms mean (p95: 5.08 ms)',
    code: `DeviceProcessEvents
| where InitiatingProcessFolderPath endswith @"\\winword.exe"
| where FolderPath endswith @"\\cmd.exe"
| where ProcessCommandLine has_any (
    "invoke-webrequest",
    "Invoke-WebRequest",
    "-Uri",
    "http://192.168.1.50/payload.exe"
  )
| project Timestamp, DeviceName, AccountName, InitiatingProcessFileName, FileName, ProcessCommandLine
| order by Timestamp desc`,
  },
];