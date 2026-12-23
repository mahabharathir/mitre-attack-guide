// ATT&CK Guide — Revamped Visual Explorer
let activeTactic = 'ALL';
let currentTechIdx = 0;
let stepTimer = null;

const TECH_STEPS = {
  T1595: [['🎯', 'Pick target IP'], ['📡', 'Send port probes'], ['📋', 'List open doors'], ['🗺️', 'Spot weak services']],
  T1589: [['🌐', 'Search LinkedIn'], ['📧', 'Collect emails'], ['🗂️', 'Check breach dumps'], ['🎯', 'Build target list']],
  T1583: [['💳', 'Buy lookalike domain'], ['🖥️', 'Rent cloud VPS'], ['🔒', 'Set up fake HTTPS'], ['🚀', 'Ready to launch']],
  T1566: [['✉️', 'Craft fake email'], ['🪝', 'Attach lure/link'], ['👆', 'Victim clicks it'], ['🚪', 'Access gained']],
  T1190: [['🔍', 'Find unpatched app'], ['🧪', 'Send exploit code'], ['💥', 'Trigger bug'], ['🐚', 'Get remote shell']],
  T1059: [['⌨️', 'Open PowerShell/Bash'], ['📜', 'Feed script command'], ['⚙️', 'OS runs it'], ['✅', 'Task completes']],
  T1204: [['📎', 'Drop tempting file'], ['👀', 'User gets curious'], ['🖱️', 'Double-clicks it'], ['⚡', 'Malware launches']],
  T1053: [['📝', 'Register task/cron'], ['⏰', 'Set midnight timer'], ['🔄', 'System reboots'], ['🧟', 'Malware wakes up']],
  T1547: [['📂', 'Copy file to folder'], ['🗝️', 'Edit Run key'], ['👤', 'User logs in'], ['▶️', 'Auto-starts again']],
  T1068: [['👤', 'Start as low user'], ['🐞', 'Find OS flaw'], ['🔑', 'Exploit privilege'], ['👑', 'Become Admin/root']],
  T1070: [['🕵️', 'Finish noisy action'], ['🧹', 'Clear event logs'], ['🗑️', 'Delete temp files'], ['👻', 'Traces vanish']],
  T1027: [['📄', 'Take readable code'], ['🔀', 'Encode in Base64'], ['🛡️', 'Bypass AV scan'], ['🔓', 'Decode in memory']],
  T1003: [['👑', 'Need admin access'], ['🧠', 'Target LSASS/shadow'], ['🧲', 'Dump hashes'], ['🔑', 'Reuse passwords']],
  T1110: [['📋', 'Load wordlist'], ['🔁', 'Try passwords fast'], ['🚫', 'Ignore lockouts'], ['🔓', 'Hit right password']],
  T1082: [['💻', 'Run systeminfo'], ['🧱', 'Check OS version'], ['🔌', 'List hardware'], ['🧭', 'Plan next move']],
  T1021: [['🔑', 'Grab valid creds'], ['🖥️', 'Open RDP / SSH'], ['🚶', 'Hop to next server'], ['🎯', 'Reach crown jewels']],
  T1560: [['📂', 'Find sensitive files'], ['📦', 'Compress into ZIP'], ['🔐', 'Add password'], ['🧳', 'Ready to steal']],
  T1071: [['📡', 'Wrap cmd in HTTPS'], ['🕒', 'Beacon periodically'], ['🎭', 'Blend with traffic'], ['🎮', 'Control remotely']],
  T1041: [['📦', 'Stage stolen data'], ['🌊', 'Split into chunks'], ['🚚', 'Send over C2'], ['💸', 'Data leaves org']],
  T1486: [['🔍', 'Locate backups'], ['🔒', 'Encrypt all files'], ['📝', 'Drop ransom note'], ['💰', 'Demand payment']]
};

const SUBTECH_EXAMPLES = {
  T1595: 'T1595.001 (Scanning IP Blocks) · T1595.002 (Vulnerability Scanning)',
  T1566: 'T1566.001 (Spearphishing Attachment) · T1566.002 (Spearphishing Link)',
  T1059: 'T1059.001 (PowerShell) · T1059.004 (Unix Shell)',
  T1053: 'T1053.003 (Cron) · T1053.005 (Scheduled Task)',
  T1547: 'T1547.001 (Registry Run Keys / Startup Folder)',
  T1070: 'T1070.001 (Clear Windows Event Logs) · T1070.004 (File Deletion)',
  T1003: 'T1003.001 (LSASS Memory) · T1003.008 (/etc/passwd & /etc/shadow)',
  T1110: 'T1110.001 (Password Guessing) · T1110.003 (Password Spraying)',
  T1021: 'T1021.001 (Remote Desktop Protocol) · T1021.004 (SSH)',
  T1071: 'T1071.001 (Web Protocols — HTTP/HTTPS) · T1071.004 (DNS)'
};

const REAL_EVENTS = {
  T1595: 'Log4Shell (2021): Within hours of disclosure, automated scanners swept the entire internet probing for exposed Java servers.',
  T1589: 'MGM Resorts (2023): Attackers researched employee names and roles on LinkedIn before social-engineering the IT help desk.',
  T1583: 'SolarWinds (2020): Operators rented legitimate cloud VPS servers inside the US so their C2 traffic blended in with normal traffic.',
  T1566: 'Target Breach (2013): Attackers phished a third-party HVAC vendor to steal credentials and pivot into Target’s network.',
  T1190: 'Equifax (2017): Hackers exploited an unpatched Apache Struts web flaw (CVE-2017-5638), exposing 147M people’s records.',
  T1059: 'SolarWinds / APT29 (2020): Attackers used PowerShell and Windows scripting tools to blend in with normal admin activity.',
  T1204: 'Dridex & Emotet Campaigns: Victims opened fake "Invoice.docm" attachments that silently launched malicious macros.',
  T1053: 'SolarWinds (2020): Operators created scheduled tasks to re-run backdoor payloads quietly across compromised networks.',
  T1547: 'TrickBot / Conti Operations: Malware added Windows Registry Run keys so it restarted automatically after every reboot.',
  T1068: 'EternalBlue / WannaCry (2017): Exploited a Windows SMB flaw to gain SYSTEM-level control and spread rapidly.',
  T1070: 'Colonial Pipeline / DarkSide (2021): Ransomware crews routinely cleared event logs and wiped forensic artifacts post-attack.',
  T1027: 'SolarWinds SUNBURST (2020): Strings and C2 domains were obfuscated and dormant for 12–14 days to dodge sandboxes.',
  T1003: 'NotPetya (2017): Used Mimikatz to dump Windows passwords from memory, enabling instant worm-like spread.',
  T1110: 'Microsoft Midnight Blizzard (2024): Used low-and-slow password spraying against a legacy test account without MFA.',
  T1082: 'Most Ransomware Intrusions: Attackers run systeminfo, nltest, and whoami within minutes of landing to map the host.',
  T1021: 'Target (2013) & Colonial Pipeline (2021): Stolen credentials let attackers move laterally to high-value servers via RDP/SMB.',
  T1560: 'MOVEit Transfer (2023): Cl0p operators staged and compressed stolen databases into archives before exfiltration.',
  T1071: 'SolarWinds (2020): Disguised C2 commands inside standard DNS requests and HTTPS API traffic to look completely normal.',
  T1041: 'Lapsus$ & Modern Extortion Groups: Exfiltrate gigabytes of corporate files using Rclone over encrypted outbound channels.',
  T1486: 'WannaCry (2017) & Colonial Pipeline (2021): Encrypted critical systems worldwide, halting hospitals, fuel lines, and shipping.'
};

const DEPTH_DATA = {
  T1595: { telemetry: 'Firewall / IDS logs, NetFlow, WAF probe counts', hunting: 'Common tools: Nmap, Masscan, Shodan. Flag single source IPs hitting >20 ports in 10s.', signal: 'src_ip count(distinct dest_port) > 20 | bin=10s' },
  T1589: { telemetry: 'OSINT / brand-monitoring alerts, breach notification feeds', hunting: 'Track public exposure of employee email formats and credential dumps.', signal: 'domain_mentions OR breach_feed matches org_domain' },
  T1583: { telemetry: 'Passive DNS, CT logs, Newly Registered Domain (NRD) feeds', hunting: 'Watch for typosquatted domains registered within the last 14 days.', signal: 'levenshtein(domain, org_domain) <= 2 AND age < 14d' },
  T1566: { telemetry: 'Email gateway logs, SPF/DKIM/DMARC, Proxy/DNS clicks', hunting: 'Look for Office/PDF spawning cmd.exe or powershell.exe shortly after mail delivery.', signal: 'parent:OUTLOOK|WINWORD -> child:powershell|cmd|mshta' },
  T1190: { telemetry: 'WAF logs, web server access/error logs, EDR process tree', hunting: 'Common targets: VPN appliances, unpatched APIs, deserialization bugs.', signal: 'parent:w3wp|nginx|java -> child:whoami|curl|sh' },
  T1059: { telemetry: 'PowerShell Script Block Logging (EID 4104), Sysmon EID 1, auditd', hunting: 'Hunt for -EncodedCommand, -WindowStyle Hidden, or IEX download cradles.', signal: 'CommandLine contains "-enc" OR "FromBase64String" OR "IEX"' },
  T1204: { telemetry: 'Sysmon EID 1 & 11, Mark-of-the-Web (MOTW), EDR alerts', hunting: 'Track unsigned executables launched from Downloads, Temp, or archive paths.', signal: 'Image path in (Downloads, Temp, AppData) AND ZoneId=3' },
  T1053: { telemetry: 'Windows Security EID 4698, Sysmon EID 1, /var/log/cron', hunting: 'Hunt for schtasks/crontab entries pointing to Temp, AppData, or encoded scripts.', signal: 'EventID=4698 AND TaskContent contains ("powershell"|"Temp")' },
  T1547: { telemetry: 'Sysmon EID 12/13/14 (Registry), Startup folder file writes', hunting: 'Monitor Run/RunOnce keys pointing to non-standard binary paths.', signal: 'TargetObject contains "\\CurrentVersion\\Run" -> Temp' },
  T1068: { telemetry: 'Sysmon EID 1/7, Kernel/driver crash events, token elevation logs', hunting: 'Watch for sudden integrity-level jumps from Medium to SYSTEM.', signal: 'ProcessIntegrity: Medium -> child: SYSTEM' },
  T1070: { telemetry: 'Windows Security EID 1102, System EID 104, auditd log rotation', hunting: 'Always alert immediately on wevtutil cl or history file truncation.', signal: 'EventID IN (1102, 104) OR cmd contains "wevtutil cl"' },
  T1027: { telemetry: 'EDR AMSI telemetry, Sysmon EID 1, sandbox detonation logs', hunting: 'Flag abnormally high command-line entropy or long Base64 strings.', signal: 'strlen(CommandLine) > 400 AND entropy > 4.5' },
  T1003: { telemetry: 'Sysmon EID 10 (LSASS access), Security EID 4663, auditd /etc/shadow', hunting: 'Common tools: Mimikatz, ProcDump, comsvcs.dll MiniDump.', signal: 'TargetImage endswith "lsass.exe" AND GrantedAccess IN (0x1010,0x1410)' },
  T1110: { telemetry: 'VPN/IAM/AD Security EID 4625 (failed logins), 4624 (success)', hunting: 'Detect password spraying: 1–2 attempts per user across >20 accounts.', signal: 'EventID=4625 count(distinct User) > 20 from same src_ip' },
  T1082: { telemetry: 'Sysmon EID 1, Linux auditd EXECVE logs', hunting: 'Flag bursts of systeminfo, hostname, uname, whoami within 60s.', signal: 'count(recon_cmds) >= 3 within 60s by same host' },
  T1021: { telemetry: 'Windows EID 4624 Type 3/10, SSH auth.log, internal NetFlow', hunting: 'Hunt for workstation-to-workstation RDP/SSH or unexpected admin shares.', signal: 'src_type=workstation -> dest_port IN (3389, 22, 445)' },
  T1560: { telemetry: 'Sysmon EID 1 & 11 (file create), DLP alerts', hunting: 'Watch for 7z, rar, zip, tar creating large archives in Temp/ProgramData.', signal: 'Image in (7z, rar, tar) AND file_size > 100MB in Temp' },
  T1071: { telemetry: 'Proxy/Firewall egress logs, Zeek conn/ssl/dns, JA3 fingerprints', hunting: 'Detect regular C2 beaconing intervals (low jitter) to low-reputation domains.', signal: 'stdev(inter_arrival_time) < 2s over >= 20 conns' },
  T1041: { telemetry: 'NetFlow, Proxy bytes_out, DLP egress inspection', hunting: 'Common tools: Rclone, MegaSync, curl POST. Watch outbound spikes at night.', signal: 'sum(bytes_out) > 1GB to new ASN outside business hrs' },
  T1486: { telemetry: 'EDR file-mod rate, VSSAdmin EID 524, backup service alerts', hunting: 'Alert on shadow-copy deletion (vssadmin delete shadows) + rapid renames.', signal: 'cmd contains "vssadmin delete shadows" OR renames > 500/min' }
};

function tacticMeta(name) {
  return TACTICS.find((t) => t.name === name) || { id: '', color: '#38bdf8' };
}

function renderLifecycleBar() {
  const bar = document.getElementById('lifecycle-bar');
  const present = [...new Set(TECHNIQUES.map((t) => t.tactic))];
  bar.innerHTML = '';

  const allBtn = document.createElement('button');
  allBtn.className = `lifecycle-chip ${activeTactic === 'ALL' ? 'active' : ''}`;
  allBtn.style.setProperty('--chip-color', '#38bdf8');
  allBtn.innerHTML = `<span class="chip-dot"></span>All (${TECHNIQUES.length})`;
  allBtn.addEventListener('click', () => {
    activeTactic = 'ALL';
    renderLifecycleBar();
    renderCards();
  });
  bar.appendChild(allBtn);

  present.forEach((tacName) => {
    const meta = tacticMeta(tacName);
    const btn = document.createElement('button');
    btn.className = `lifecycle-chip ${activeTactic === tacName ? 'active' : ''}`;
    btn.style.setProperty('--chip-color', meta.color);
    btn.innerHTML = `<span class="chip-dot"></span>${meta.id} · ${tacName}`;
    btn.addEventListener('click', () => {
      activeTactic = tacName;
      renderLifecycleBar();
      renderCards();
    });
    bar.appendChild(btn);
  });
}

function renderCards() {
  const grid = document.getElementById('cards-grid');
  const q = document.getElementById('search-input').value.trim().toLowerCase();

  const filtered = TECHNIQUES.filter((t) => {
    if (activeTactic !== 'ALL' && t.tactic !== activeTactic) return false;
    if (!q) return true;
    const hunt = DEPTH_DATA[t.id]?.hunting || '';
    return (
      t.id.toLowerCase().includes(q) ||
      t.name.toLowerCase().includes(q) ||
      t.tactic.toLowerCase().includes(q) ||
      t.analogy.toLowerCase().includes(q) ||
      hunt.toLowerCase().includes(q)
    );
  });

  document.getElementById('result-count').textContent = `Showing ${filtered.length} of ${TECHNIQUES.length}`;

  if (!filtered.length) {
    grid.innerHTML = '<p style="color:#9aa7bd">No techniques matched your search. Try clearing the filter or searching another keyword.</p>';
    return;
  }

  grid.innerHTML = filtered
    .map((t) => {
      const meta = tacticMeta(t.tactic);
      const steps = TECH_STEPS[t.id] || [];
      const mini = steps.map((s) => `<span>${s[0]}</span>`).join('<span class="mini-arrow">→</span>');
      return `
        <article class="tech-card" data-id="${t.id}" style="--tac-color:${meta.color}">
          <div class="tech-top">
            <span class="pill pill-cyan mono">${t.id}</span>
            <span class="tech-tactic">${t.tactic}</span>
          </div>
          <h3>${t.name}</h3>
          <p class="tech-analogy">🎭 ${t.analogy}</p>
          <div class="mini-flow" title="Step-by-step flow">${mini}</div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll('.tech-card').forEach((card) => {
    card.addEventListener('click', () => openModal(card.dataset.id));
  });
}

function stopSteps() {
  clearInterval(stepTimer);
  stepTimer = null;
  document.getElementById('btn-play-steps').textContent = '▶ Play';
  document.querySelectorAll('.step-node').forEach((n) => n.classList.remove('active-step', 'dim-step'));
}

function playSteps() {
  const nodes = [...document.querySelectorAll('.step-node')];
  if (!nodes.length) return;
  stopSteps();
  document.getElementById('btn-play-steps').textContent = '⏸ Playing...';
  let i = 0;
  const mark = (idx) => nodes.forEach((n, j) => {
    n.classList.toggle('active-step', j === idx);
    n.classList.toggle('dim-step', j !== idx);
  });
  mark(i);
  stepTimer = setInterval(() => {
    i += 1;
    if (i >= nodes.length) return stopSteps();
    mark(i);
  }, 900);
}

function openModal(id) {
  const idx = TECHNIQUES.findIndex((t) => t.id === id);
  if (idx === -1) return;
  currentTechIdx = idx;
  const t = TECHNIQUES[idx];
  stopSteps();

  document.getElementById('modal-id').textContent = t.id;
  document.getElementById('modal-tactic').textContent = t.tactic;
  document.getElementById('modal-title').textContent = t.name;
  document.getElementById('modal-analogy').textContent = t.analogy;
  document.getElementById('modal-desc').textContent = t.desc;
  document.getElementById('modal-real').textContent = REAL_EVENTS[id] || '';
  document.getElementById('modal-defense').textContent = t.defense;
  document.getElementById('modal-pos').textContent = `${idx + 1} / ${TECHNIQUES.length}`;

  document.getElementById('modal-steps').innerHTML = (TECH_STEPS[id] || [])
    .map((s, i) => `
      <div class="step-node">
        <span class="step-num">Step ${i + 1}</span>
        <span class="step-icon">${s[0]}</span>
        <span class="step-label">${s[1]}</span>
      </div>
    `)
    .join('');

  const subWrap = document.getElementById('modal-subtech-wrap');
  if (SUBTECH_EXAMPLES[id]) {
    subWrap.classList.remove('hidden');
    document.getElementById('modal-subtech').textContent = SUBTECH_EXAMPLES[id];
  } else {
    subWrap.classList.add('hidden');
  }

  const d = DEPTH_DATA[id];
  document.getElementById('modal-telemetry').textContent = d?.telemetry || '';
  document.getElementById('modal-hunting').textContent = d?.hunting || '';
  document.getElementById('modal-signal').textContent = d?.signal || '';

  document.getElementById('tech-modal').classList.remove('hidden');
}

function closeModal() {
  stopSteps();
  document.getElementById('tech-modal').classList.add('hidden');
}

function navModal(delta) {
  const next = (currentTechIdx + delta + TECHNIQUES.length) % TECHNIQUES.length;
  openModal(TECHNIQUES[next].id);
}

// Events
document.getElementById('search-input').addEventListener('input', renderCards);
document.getElementById('btn-random').addEventListener('click', () => {
  openModal(TECHNIQUES[Math.floor(Math.random() * TECHNIQUES.length)].id);
});
document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('tech-modal').addEventListener('click', (e) => {
  if (e.target.id === 'tech-modal') closeModal();
});
document.getElementById('btn-play-steps').addEventListener('click', playSteps);
document.getElementById('btn-prev').addEventListener('click', () => navModal(-1));
document.getElementById('btn-next').addEventListener('click', () => navModal(1));
document.getElementById('btn-copy-signal').addEventListener('click', async () => {
  const text = document.getElementById('modal-signal').textContent;
  try {
    await navigator.clipboard.writeText(text);
    const btn = document.getElementById('btn-copy-signal');
    btn.textContent = 'Copied!';
    setTimeout(() => (btn.textContent = 'Copy'), 1400);
  } catch {}
});
document.addEventListener('keydown', (e) => {
  if (document.getElementById('tech-modal').classList.contains('hidden')) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowRight') navModal(1);
  if (e.key === 'ArrowLeft') navModal(-1);
});

// Boot
document.getElementById('stat-techs').textContent = TECHNIQUES.length;
renderLifecycleBar();
renderCards();
