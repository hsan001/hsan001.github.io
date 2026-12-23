export interface CtfChallenge {
  name: string;
  category: string;
  tier: 'Novice' | 'Intermediate';
  points: number;
  methodology: string;
  tools: string[];
}

export const CTF_SUMMARY = {
  event: 'BPN Group UAE Hiring CTF',
  date: 'Dec 23, 2026',
  totalPoints: 850,
  thresholdsCleared: 'Cleared 500-pt & 700-pt qualification tiers',
  challengesSolved: 4,
} as const;

export const CTF_CHALLENGES: CtfChallenge[] = [
  {
    name: 'Silent Leak',
    category: 'Forensics · Blue Team',
    tier: 'Intermediate',
    points: 250,
    methodology:
      'Analyzed PCAPNG capture to uncover covert Base32 DNS exfiltration with out-of-order chunk retries, extracted an HTTP-delivered PowerShell exfiltration script, correlated hostnames via DHCP, derived SHA-256 XOR keys, GZip-decompressed both streams, and isolated the true finance exfiltration from the HR decoy.',
    tools: ['tshark', 'Python', 'DNS/DHCP Analysis', 'XOR + GZip'],
  },
  {
    name: 'Malicious Session',
    category: 'Forensics · Blue Team',
    tier: 'Novice',
    points: 100,
    methodology:
      'Triaged Windows Sysmon EVTX logs via Chainsaw and jq, tracing process creation (Event ID 1) and alternate data stream hashes (Event ID 15) written by browser execution to recover an encoded staging payload.',
    tools: ['Chainsaw', 'jq', 'Sysmon EID 1/15', 'EVTX Triage'],
  },
  {
    name: 'Running Late',
    category: 'OSINT · Red Team',
    tier: 'Intermediate',
    points: 250,
    methodology:
      'Audited image metadata via exiftool (confirmed stripped screenshot dimensions) and performed architectural/transit visual geolocation across Berlin waterways to pinpoint exact corridor coordinates.',
    tools: ['exiftool', 'Visual Geolocation', 'OSINT'],
  },
  {
    name: 'Firmware Loader',
    category: 'Reverse Engineering · Red Team',
    tier: 'Intermediate',
    points: 250,
    methodology:
      'Completed binary reverse-engineering analysis of the firmware loader challenge to recover validation logic and reach 850 cumulative points.',
    tools: ['Binary Analysis', 'Reverse Engineering'],
  },
];