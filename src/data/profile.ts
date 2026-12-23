export interface CredentialItem {
  name: string;
  issuer: string;
  date: string;
  status: 'earned' | 'in-progress';
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  timeline: string;
  highlights: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  mode: string;
  timeline: string;
  bullets: string[];
}

export interface FrameworkAlignment {
  code: string;
  scope: string;
  detail: string;
}

export const PROFILE = {
  name: 'Mohammad Hassan Jalal',
  handle: 'hsan001',
  role: 'SOC Detection & AppSec Engineer',
  subrole: 'Master of Applied Cybersecurity Candidate · Dubai, UAE',
  location: 'Dubai, United Arab Emirates',
  email: 'hsanjlallko@gmail.com',
  githubUrl: 'https://github.com/hsan001',
  linkedinUrl: 'https://www.linkedin.com/in/mohammad-hassan-jalal/',
  summary:
    'Applied cybersecurity researcher and detection engineer building reproducible telemetry parsers, provenance-aware causal DAG triage engines, and air-gapped Sigma-to-SIEM pipelines aligned with UAE regulatory controls.',
  cumulativeCiTests: {
    passed: 108,
    total: 108,
    dockerUid: 'UID 10001:10001',
  },
} as const;

export const FRAMEWORKS: FrameworkAlignment[] = [
  {
    code: 'DESC ISR v2.0',
    scope: 'Domains 4, 5, 6, 8, 11, 13',
    detail: 'Audit integrity, sovereign data residency, incident SLA mapping',
  },
  {
    code: 'UAE NESA IAS',
    scope: 'Control Matrix Alignment',
    detail: 'Critical information assurance & continuous monitoring controls',
  },
  {
    code: 'ISO/IEC 27001:2022',
    scope: 'Threat Modeling & Logging',
    detail: 'STRIDE threat models and tamper-evident telemetry pipelines',
  },
  {
    code: 'UAE Decree-Law 34/2021',
    scope: 'Evidentiary Mapping',
    detail: 'Chain-of-custody SHA-256 hashing & UAE PDPL (No. 45/2021) alignment',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Cybersecurity Intern',
    organization: 'Krutanic',
    mode: 'Remote',
    timeline: 'Sep 2024 – Oct 2024',
    bullets: [
      'Performed Splunk SIEM alert triage across Windows Security and Linux authentication telemetry mapped to MITRE ATT&CK techniques.',
      'Executed web application security assessments and lab exercises using Burp Suite, OWASP ZAP, Metasploit, and Autopsy digital forensics.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Applied Cybersecurity',
    institution: 'University of Wollongong in Dubai (UOWD)',
    location: 'Dubai, UAE',
    timeline: 'Apr 2026 – Jul 2027 (Expected)',
    highlights: [
      'Secure Software Development & Penetration Testing',
      'Network Security Architecture & Telemetry Analysis',
      'Advanced Cryptography & Information Security Risk Management',
    ],
  },
  {
    degree: 'B.Tech in Computer Science & Engineering (Cybersecurity & Digital Forensics)',
    institution: 'University of Petroleum and Energy Studies (UPES)',
    location: 'Dehradun, India',
    timeline: '2019 – 2023',
    highlights: [
      'Specialization in Cybersecurity and Digital Forensics (including Autopsy forensic analysis)',
    ],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    name: 'Microsoft Applied Skills: Defend Against Cyberthreats with Microsoft Defender XDR',
    issuer: 'Microsoft',
    date: 'Dec 2026',
    status: 'earned',
  },
  {
    name: 'Cybersecurity & Internet of Things (IoT)',
    issuer: 'Coursera',
    date: 'Dec 2026',
    status: 'earned',
  },
  {
    name: 'SOC Analyst Path',
    issuer: 'Hack The Box (HTB)',
    date: 'Active since Sep 2026',
    status: 'in-progress',
  },
  {
    name: 'Certified in Cybersecurity (CC) Track',
    issuer: 'ISC2',
    date: 'In Progress',
    status: 'in-progress',
  },
  {
    name: 'Cybersecurity Specialist Track',
    issuer: 'IBM',
    date: 'In Progress',
    status: 'in-progress',
  },
];

export const STACK_GROUPS = [
  {
    category: 'SOC & Detection Engineering',
    items: ['Splunk (SPL)', 'Microsoft Sentinel (KQL)', 'Microsoft Defender XDR', 'Wazuh EDR', 'Sigma v2 / pySigma', 'MITRE ATT&CK'],
  },
  {
    category: 'Telemetry & Network',
    items: ['Windows Sysmon', 'Linux auditd', 'Zeek', 'Suricata IDS/IPS', 'pfSense', 'NetworkX DAG'],
  },
  {
    category: 'AppSec, DFIR & Engineering',
    items: ['Python 3', 'Burp Suite', 'OWASP ZAP', 'Autopsy', 'Bandit / Semgrep', 'Docker (Non-Root)', 'GitHub Actions CI'],
  },
] as const;