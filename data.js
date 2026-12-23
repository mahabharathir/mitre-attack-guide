// Curated, beginner-friendly MITRE ATT&CK Enterprise dataset
const TACTICS = [
  { id: 'TA0043', name: 'Reconnaissance', color: '#38bdf8' },
  { id: 'TA0042', name: 'Resource Development', color: '#60a5fa' },
  { id: 'TA0001', name: 'Initial Access', color: '#818cf8' },
  { id: 'TA0002', name: 'Execution', color: '#a78bfa' },
  { id: 'TA0003', name: 'Persistence', color: '#c084fc' },
  { id: 'TA0004', name: 'Privilege Escalation', color: '#e879f9' },
  { id: 'TA0005', name: 'Defense Evasion', color: '#f472b6' },
  { id: 'TA0006', name: 'Credential Access', color: '#fb7185' },
  { id: 'TA0007', name: 'Discovery', color: '#fb923c' },
  { id: 'TA0008', name: 'Lateral Movement', color: '#fbbf24' },
  { id: 'TA0009', name: 'Collection', color: '#a3e635' },
  { id: 'TA0011', name: 'Command & Control', color: '#4ade80' },
  { id: 'TA0010', name: 'Exfiltration', color: '#2dd4bf' },
  { id: 'TA0040', name: 'Impact', color: '#f87171' },
];

const TECHNIQUES = [
  {
    id: 'T1595',
    name: 'Active Scanning',
    tactic: 'Reconnaissance',
    analogy: 'Walking around a building rattling every doorknob to see which ones are unlocked.',
    desc: 'Attackers probe target IPs and domains with port scanners or vulnerability scanners to map exposed services before attacking.',
    defense: 'Minimize publicly exposed ports, monitor for repeated connection probes, and use rate limiting or WAF rules.'
  },
  {
    id: 'T1589',
    name: 'Gather Victim Identity Info',
    tactic: 'Reconnaissance',
    analogy: 'Reading a company’s public org chart and social media to learn who works in Payroll.',
    desc: 'Collecting emails, employee names, and credentials from public sites, breach dumps, or LinkedIn for targeted attacks.',
    defense: 'Limit sensitive details shared publicly, train staff on OSINT risks, and monitor breach-notification services.'
  },
  {
    id: 'T1583',
    name: 'Acquire Infrastructure',
    tactic: 'Resource Development',
    analogy: 'Renting a getaway car and a burner phone before the heist.',
    desc: 'Buying domains, VPS servers, or compromised routers to host phishing pages and command-and-control servers.',
    defense: 'Track newly registered lookalike domains, enforce DNS blocklists, and inspect outbound traffic to unknown IPs.'
  },
  {
    id: 'T1566',
    name: 'Phishing',
    tactic: 'Initial Access',
    analogy: 'A burglar dressed as a pizza delivery guy handing you a "free coupon" that unlocks your door.',
    desc: 'Sending deceptive emails or messages with malicious attachments or fake login links to trick users into granting access.',
    defense: 'Enable MFA, configure DMARC/DKIM/SPF, use email filtering, and run regular phishing-awareness training.'
  },
  {
    id: 'T1190',
    name: 'Exploit Public-Facing App',
    tactic: 'Initial Access',
    analogy: 'Crawling through a broken basement window nobody bothered to repair.',
    desc: 'Leveraging software bugs or unpatched vulnerabilities in internet-facing web apps, VPNs, or APIs to break in.',
    defense: 'Patch promptly, isolate public services, run regular vulnerability scans, and deploy a Web Application Firewall.'
  },
  {
    id: 'T1059',
    name: 'Command & Scripting Interpreter',
    tactic: 'Execution',
    analogy: 'Using the house’s own intercom and smart-home controls to carry out your orders.',
    desc: 'Running attacker commands via built-in tools like PowerShell, Bash, Python, or Command Prompt.',
    defense: 'Enable script-block logging, restrict PowerShell execution policies, and alert on suspicious encoded commands.'
  },
  {
    id: 'T1204',
    name: 'User Execution',
    tactic: 'Execution',
    analogy: 'Leaving a shiny USB stick labeled "Salaries" in the lobby and waiting for curiosity to win.',
    desc: 'Relying on a human victim to double-click a malicious document, installer, or link to launch malware.',
    defense: 'Use application allowlisting, disable risky Office macros, and educate users to verify unexpected files.'
  },
  {
    id: 'T1053',
    name: 'Scheduled Task / Job',
    tactic: 'Persistence',
    analogy: 'Setting a secret daily alarm on someone’s phone that re-opens your favorite app every midnight.',
    desc: 'Creating Windows Scheduled Tasks or Linux cron jobs so malware automatically restarts after reboots.',
    defense: 'Monitor creation of new scheduled tasks and cron entries, and audit unusual startup commands regularly.'
  },
  {
    id: 'T1547',
    name: 'Boot or Logon Autostart',
    tactic: 'Persistence',
    analogy: 'Sneaking your tool onto the chef’s morning checklist so it gets turned on every single day.',
    desc: 'Placing entries in Registry Run keys or Startup folders so malicious code executes every time a user logs in.',
    defense: 'Track changes to Run keys and Startup folders with EDR tooling and restrict local admin rights.'
  },
  {
    id: 'T1068',
    name: 'Exploitation for Priv Escalation',
    tactic: 'Privilege Escalation',
    analogy: 'Picking the lock on the manager’s office to grab the master keyring.',
    desc: 'Exploiting a local OS or driver flaw to jump from a low-privileged user account to Administrator/root.',
    defense: 'Keep OS kernels and drivers patched, enforce least privilege, and isolate critical system processes.'
  },
  {
    id: 'T1070',
    name: 'Indicator Removal',
    tactic: 'Defense Evasion',
    analogy: 'Wiping fingerprints off the doorknob and erasing the security camera tape on your way out.',
    desc: 'Clearing event logs, deleting dropped files, or modifying timestamps to hide evidence of an intrusion.',
    defense: 'Forward logs immediately to a central, immutable SIEM and alert on sudden log-clearing events.'
  },
  {
    id: 'T1027',
    name: 'Obfuscated Files or Information',
    tactic: 'Defense Evasion',
    analogy: 'Writing your secret plan in invisible ink and coded slang so guards can’t read it.',
    desc: 'Encoding, encrypting, or packing malware payloads (e.g., Base64) to evade signature-based detection.',
    defense: 'Inspect runtime behavior rather than just file hashes, and monitor for heavily encoded script launches.'
  },
  {
    id: 'T1003',
    name: 'OS Credential Dumping',
    tactic: 'Credential Access',
    analogy: 'Opening the hotel safe where everyone’s spare room keys are stored.',
    desc: 'Extracting password hashes or plaintext tokens from memory (e.g., LSASS) or system files like `/etc/shadow`.',
    defense: 'Enable Credential Guard, restrict admin privileges, and alert on suspicious processes reading LSASS memory.'
  },
  {
    id: 'T1110',
    name: 'Brute Force',
    tactic: 'Credential Access',
    analogy: 'Trying every key on a giant keyring until the front door clicks open.',
    desc: 'Repeatedly guessing passwords or spraying common passwords across many accounts to gain access.',
    defense: 'Enforce MFA, account lockouts, strong password policies, and monitor for spikes in failed logins.'
  },
  {
    id: 'T1082',
    name: 'System Information Discovery',
    tactic: 'Discovery',
    analogy: 'Checking the floor plan and fuse box once you’re inside to see what kind of building you’re in.',
    desc: 'Querying OS version, hostname, architecture, and installed software to tailor the next stage of the attack.',
    defense: 'Baseline normal command activity and flag unusual bursts of recon commands from non-admin users.'
  },
  {
    id: 'T1021',
    name: 'Remote Services',
    tactic: 'Lateral Movement',
    analogy: 'Using a stolen staff badge to walk from the lobby into the server room next door.',
    desc: 'Using legitimate remote access tools like RDP, SSH, or SMB to hop between internal machines.',
    defense: 'Segment internal networks, require MFA for remote logins, and monitor unusual internal RDP/SSH connections.'
  },
  {
    id: 'T1560',
    name: 'Archive Collected Data',
    tactic: 'Collection',
    analogy: 'Packing all the stolen files into one zippered duffel bag before heading for the exit.',
    desc: 'Compressing and encrypting gathered files (ZIP, 7z, tar) to make them smaller and harder to inspect during theft.',
    defense: 'Monitor large archive creation in unusual folders and enforce Data Loss Prevention (DLP) policies.'
  },
  {
    id: 'T1071',
    name: 'Application Layer Protocol',
    tactic: 'Command & Control',
    analogy: 'Sending secret instructions hidden inside completely ordinary-looking postcards.',
    desc: 'Blending attacker command-and-control traffic into normal protocols like HTTPS, DNS, or HTTP.',
    defense: 'Inspect outbound DNS/TLS anomalies, detect periodic beaconing patterns, and block known C2 domains.'
  },
  {
    id: 'T1041',
    name: 'Exfiltration Over C2 Channel',
    tactic: 'Exfiltration',
    analogy: 'Sneaking stolen jewels out inside the same laundry truck that brought you in.',
    desc: 'Sending stolen data out of the network using the already-established command-and-control connection.',
    defense: 'Monitor abnormal outbound data volume, inspect encrypted egress spikes, and use DLP rules.'
  },
  {
    id: 'T1486',
    name: 'Data Encrypted for Impact',
    tactic: 'Impact',
    analogy: 'Locking every filing cabinet in the office and throwing away the key unless you pay up.',
    desc: 'Ransomware encrypting files across systems to disrupt business operations and demand ransom.',
    defense: 'Maintain offline immutable backups, detect rapid bulk file modification, and restrict lateral movement.'
  }
];

const QUIZ_QUESTIONS = [
  {
    category: 'Scenario',
    question: 'An attacker sends HR a fake PDF invoice that runs a macro when opened. Which Technique is the email itself?',
    options: ['T1566 — Phishing', 'T1053 — Scheduled Task', 'T1003 — OS Credential Dumping', 'T1486 — Data Encrypted for Impact'],
    answer: 0,
    explain: 'Phishing (T1566) is the Initial Access technique of sending deceptive messages to trick victims.'
  },
  {
    category: 'Tactic Match',
    question: 'Malware creates a cron job so it restarts every time the Linux server reboots. Which Tactic is this?',
    options: ['Exfiltration', 'Persistence', 'Discovery', 'Reconnaissance'],
    answer: 1,
    explain: 'Surviving reboots and keeping a foothold is the goal of Persistence (TA0003).'
  },
  {
    category: 'Concept',
    question: 'Why do attackers love T1059 (Command & Scripting Interpreter) like PowerShell?',
    options: ['It hides Wi-Fi signals', 'It lets them use built-in tools already trusted on the system', 'It patches the OS automatically', 'It encrypts DNS records'],
    answer: 1,
    explain: 'Using built-in interpreters ("living off the land") helps attackers blend in with normal admin activity.'
  },
  {
    category: 'Defense',
    question: 'What is the single best way to stop T1486 (Ransomware) from crippling your business?',
    options: ['Rename your desktop folder', 'Keep tested, offline immutable backups', 'Disable your firewall', 'Use only HTTP websites'],
    answer: 1,
    explain: 'Offline immutable backups ensure you can recover even if active systems are encrypted.'
  },
  {
    category: 'Scenario',
    question: 'An attacker compresses 10 GB of sensitive spreadsheets into a password-protected ZIP file. Which Technique is this?',
    options: ['T1560 — Archive Collected Data', 'T1110 — Brute Force', 'T1595 — Active Scanning', 'T1021 — Remote Services'],
    answer: 0,
    explain: 'Packing stolen data into an archive before sending it out is Collection: T1560.'
  },
  {
    category: 'Scenario',
    question: 'After breaking into one laptop, the attacker uses RDP to hop over to the file server. Which Tactic is that?',
    options: ['Lateral Movement', 'Resource Development', 'Impact', 'Reconnaissance'],
    answer: 0,
    explain: 'Moving from one internal system to another via remote services like RDP is Lateral Movement.'
  },
  {
    category: 'Concept',
    question: 'An attacker clears the Windows Security Event Log to hide their tracks. Which Technique ID is this?',
    options: ['T1070 — Indicator Removal', 'T1082 — System Info Discovery', 'T1589 — Gather Victim Identity', 'T1041 — Exfiltration Over C2'],
    answer: 0,
    explain: 'Deleting logs and wiping forensic evidence is Indicator Removal (T1070) under Defense Evasion.'
  },
  {
    category: 'Scenario',
    question: 'Trying 1,000 common passwords against a VPN login page is an example of:',
    options: ['T1110 — Brute Force', 'T1027 — Obfuscated Files', 'T1583 — Acquire Infrastructure', 'T1204 — User Execution'],
    answer: 0,
    explain: 'Repeatedly guessing passwords to gain valid credentials is Brute Force (T1110).'
  }
];

const KILL_CHAIN_MISSIONS = [
  {
    id: 'invoice',
    title: '📧 The Fake Invoice Trap',
    desc: 'Put these 5 attacker steps in the classic MITRE ATT&CK order from first touch to final impact.',
    steps: [
      { label: 'Scan public email & LinkedIn names', tactic: 'Reconnaissance' },
      { label: 'Send fake PDF invoice email', tactic: 'Initial Access' },
      { label: 'Run PowerShell payload on laptop', tactic: 'Execution' },
      { label: 'Steal password hashes from memory', tactic: 'Credential Access' },
      { label: 'Encrypt shared drives for ransom', tactic: 'Impact' }
    ]
  },
  {
    id: 'midnight',
    title: '🌙 Midnight Server Heist',
    desc: 'Trace how an intruder silently steals customer records from an unpatched web server.',
    steps: [
      { label: 'Exploit unpatched web app bug', tactic: 'Initial Access' },
      { label: 'Add a hidden cron job for reboot', tactic: 'Persistence' },
      { label: 'Hop to database server via SSH', tactic: 'Lateral Movement' },
      { label: 'ZIP customer tables into one file', tactic: 'Collection' },
      { label: 'Upload ZIP over HTTPS C2 channel', tactic: 'Exfiltration' }
    ]
  }
];

const BADGES = [
  { id: 'first_learn', icon: '🌱', name: 'First Clue', desc: 'Learn your first technique' },
  { id: 'five_learn', icon: '📚', name: 'Card Collector', desc: 'Learn 5 techniques' },
  { id: 'quiz_first', icon: '🎯', name: 'Sharpshooter', desc: 'Get a quiz question right' },
  { id: 'streak_3', icon: '🔥', name: 'On Fire', desc: 'Reach a 3-answer quiz streak' },
  { id: 'match_win', icon: '🧩', name: 'Pair Master', desc: 'Complete a Match Game board' },
  { id: 'chain_win', icon: '⛓️', name: 'Chain Breaker', desc: 'Solve a Kill Chain mission' }
];

const RANKS = [
  { min: 0, name: 'Recruit' },
  { min: 75, name: 'Packet Sniffer' },
  { min: 175, name: 'SOC Analyst' },
  { min: 300, name: 'Threat Hunter' },
  { min: 475, name: 'Red Team Lead' },
  { min: 700, name: 'ATT&CK Master' }
];
