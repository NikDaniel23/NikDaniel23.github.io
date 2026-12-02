/* ==========================================================================
   data.js — THE ARCHIVE REGISTRY
   Every writeup, investigation, project, note and log entry is listed here
   once. Section pages build their lists from this file, the home page uses
   it for "Updated <date>" notes, and the search page searches it.

   TO ADD AN ENTRY: copy one block below, paste it, and edit the values.
     section  : soc-journey | tryhackme | ctf | osint | projects | networking | threat-intel
     category : sub-heading it is listed under (must match the section page exactly)
     title    : link text
     url      : path from the site root (no leading slash)
     date     : YYYY-MM-DD
     meta     : optional short detail (difficulty, platform ...)
     tags     : extra search words
     summary  : one sentence, shown in search results
     example  : true while it is placeholder content — delete the line when real
   ========================================================================== */
window.ARCHIVE = [

  /* ---- SOC Analyst Learning Journey (entries live on pages/writeups.html) */
  {
    section: "soc-journey", category: "Log",
    title: "Windows Event Logs and SIEM Basics",
    url: "pages/writeups.html#log-2026-09-15", date: "2026-09-15",
    tags: ["siem", "windows", "event id", "4625", "splunk", "logs"],
    summary: "Key Windows Security event IDs and how a SIEM turns raw logs into alerts.",
    example: true
  },
  {
    section: "soc-journey", category: "Log",
    title: "Linux Authentication Logs",
    url: "pages/writeups.html#log-2026-08-25", date: "2026-08-25",
    tags: ["linux", "auth.log", "ssh", "brute force", "grep"],
    summary: "Reading /var/log/auth.log to spot failed SSH logins and sudo use.",
    example: true
  },
  {
    section: "soc-journey", category: "Log",
    title: "Networking Fundamentals Refresher",
    url: "pages/writeups.html#log-2026-08-04", date: "2026-08-04",
    tags: ["tcp/ip", "osi", "wireshark", "ports"],
    summary: "OSI and TCP/IP models, the TCP handshake and a first look at Wireshark.",
    example: true
  },

  /* ---- TryHackMe ---------------------------------------------------------- */
  {
    section: "tryhackme", category: "Linux",
    title: "Linux Fundamentals Part 1",
    url: "pages/tryhackme/linux-fundamentals-1.html", date: "2026-08-18", meta: "Easy",
    tags: ["linux", "command line", "find", "grep", "shell operators"],
    summary: "First steps on the Linux command line: navigation, searching files and shell operators.",
    example: true
  },
  {
    section: "tryhackme", category: "Cyber Threat Intelligence",
    title: "Pyramid of Pain",
    url: "pages/tryhackme/pyramid-of-pain.html", date: "2026-09-22", meta: "Easy",
    tags: ["cti", "ioc", "ttp", "hashes", "detection"],
    summary: "Why some indicators cost an attacker more to change than others.",
    example: true
  },

  /* ---- CTF ------------------------------------------------------------------ */
  {
    section: "ctf", category: "Web Exploitation",
    title: "Login Portal",
    url: "pages/ctf/web-login-portal.html", date: "2026-10-05", meta: "Practice CTF — 100 pts",
    tags: ["sql injection", "sqli", "authentication bypass", "burp suite"],
    summary: "Bypassing a login form vulnerable to SQL injection.",
    example: true
  },
  {
    section: "ctf", category: "Cryptography",
    title: "Layered Encoding",
    url: "pages/ctf/crypto-layered-encoding.html", date: "2026-10-05", meta: "Practice CTF — 50 pts",
    tags: ["base64", "rot13", "cyberchef", "encoding"],
    summary: "Peeling Base64 and ROT13 layers with CyberChef.",
    example: true
  },
  {
    section: "ctf", category: "Forensics",
    title: "Leaky Capture",
    url: "pages/ctf/forensics-leaky-capture.html", date: "2026-10-06", meta: "Practice CTF — 150 pts",
    tags: ["pcap", "wireshark", "http", "credentials", "network forensics"],
    summary: "Recovering cleartext credentials from a packet capture.",
    example: true
  },

  /* ---- OSINT ---------------------------------------------------------------- */
  {
    section: "osint", category: "Investigation",
    title: "Image Geolocation Exercise",
    url: "pages/osint/image-geolocation.html", date: "2026-10-12", meta: "Training exercise",
    tags: ["geolocation", "exif", "exiftool", "reverse image search", "imint"],
    summary: "Locating where a practice photograph was taken using only open sources.",
    example: true
  },
  {
    section: "osint", category: "Investigation",
    title: "Phishing Domain Infrastructure Review",
    url: "pages/osint/phishing-domain-infrastructure.html", date: "2026-11-02", meta: "Training exercise",
    tags: ["phishing", "whois", "dns", "crt.sh", "urlscan", "certificate transparency"],
    summary: "Mapping the infrastructure behind a (fictional) credential-phishing domain.",
    example: true
  },

  /* ---- Projects --------------------------------------------------------------- */
  {
    section: "projects", category: "Project",
    title: "Home SOC Lab with Wazuh",
    url: "pages/projects/home-soc-lab.html", date: "2026-10-20", meta: "Blue team lab",
    tags: ["wazuh", "siem", "virtualbox", "home lab", "detection"],
    summary: "A virtual lab with a SIEM, monitored endpoints and an attacker machine.",
    example: true
  },
  {
    section: "projects", category: "Project",
    title: "Local LLM Log Triage Assistant",
    url: "pages/projects/llm-log-triage.html", date: "2026-11-18", meta: "Python + Ollama",
    tags: ["ollama", "llm", "python", "log analysis", "automation"],
    summary: "Using a locally hosted language model to summarise suspicious log lines.",
    example: true
  },

  /* ---- Linux & Networking documentation -------------------------------------- */
  {
    section: "networking", category: "Linux",
    title: "Linux Commands Reference",
    url: "pages/networking/linux-commands.html", date: "2026-08-10",
    tags: ["linux", "bash", "grep", "find", "chmod", "ps"],
    summary: "Everyday Linux commands grouped by task, with SOC-relevant notes."
  },
  {
    section: "networking", category: "Linux",
    title: "The Linux File System",
    url: "pages/networking/linux-filesystem.html", date: "2026-08-12",
    tags: ["linux", "fhs", "permissions", "chmod", "/etc", "/var/log"],
    summary: "Directory layout, permissions and the files an analyst checks first."
  },
  {
    section: "networking", category: "Networking",
    title: "Network Protocols",
    url: "pages/networking/network-protocols.html", date: "2026-08-14",
    tags: ["osi", "tcp/ip", "arp", "icmp", "http", "tls", "ssh", "smb"],
    summary: "The OSI and TCP/IP models and the protocols that matter most to defenders."
  },
  {
    section: "networking", category: "Networking",
    title: "Common Ports",
    url: "pages/networking/common-ports.html", date: "2026-08-14",
    tags: ["ports", "services", "nmap", "firewall"],
    summary: "Well-known ports, their services and what to watch for."
  },
  {
    section: "networking", category: "Networking",
    title: "TCP vs UDP",
    url: "pages/networking/tcp-vs-udp.html", date: "2026-08-16",
    tags: ["tcp", "udp", "handshake", "transport layer"],
    summary: "Connection-oriented versus connectionless transport, side by side."
  },
  {
    section: "networking", category: "Networking",
    title: "DNS Resolution",
    url: "pages/networking/dns-resolution.html", date: "2026-08-20",
    tags: ["dns", "resolver", "dig", "nslookup", "records"],
    summary: "How a name becomes an address, record types and DNS abuse to look for."
  },
  {
    section: "networking", category: "Networking",
    title: "Network Troubleshooting",
    url: "pages/networking/troubleshooting.html", date: "2026-08-22",
    tags: ["ping", "traceroute", "ss", "netstat", "tcpdump", "curl"],
    summary: "A bottom-up checklist and the commands for each step."
  },

  /* ---- Threat Intelligence ----------------------------------------------------- */
  {
    section: "threat-intel", category: "Threat Actor Research",
    title: "APT29 — Study Profile",
    url: "pages/threat-intel/apt29-profile.html", date: "2026-11-05",
    tags: ["apt29", "cozy bear", "midnight blizzard", "nobelium", "mitre att&ck", "g0016"],
    summary: "Study notes on a well-documented threat group, compiled from public sources.",
    example: true
  },
  {
    section: "threat-intel", category: "Malware Analysis Notes",
    title: "Static Triage Checklist for Suspicious Files",
    url: "pages/threat-intel/malware-static-triage.html", date: "2026-11-10",
    tags: ["malware", "static analysis", "hash", "strings", "pe", "capa"],
    summary: "Safe first steps for examining a suspicious file without running it.",
    example: true
  },
  {
    section: "threat-intel", category: "IOC Documentation",
    title: "IOC Register",
    url: "pages/threat-intel/ioc-register.html", date: "2026-11-12",
    tags: ["ioc", "indicators", "defang", "hashes", "domains"],
    summary: "A running table of indicators recorded during labs and exercises.",
    example: true
  },
  {
    section: "threat-intel", category: "IP & Domain Investigations",
    title: "Investigating an SSH Brute-Force Source IP",
    url: "pages/threat-intel/ip-investigation.html", date: "2026-11-14",
    tags: ["abuseipdb", "shodan", "whois", "rdap", "ssh", "brute force"],
    summary: "Enriching an IP address seen in lab authentication logs.",
    example: true
  },
  {
    section: "threat-intel", category: "Phishing Analysis",
    title: "Credential-Harvesting Email Analysis",
    url: "pages/threat-intel/phishing-email-analysis.html", date: "2026-11-25",
    tags: ["phishing", "email headers", "spf", "dkim", "dmarc", "urlscan"],
    summary: "Header and link analysis of a (fictional) password-reset lure.",
    example: true
  }

];
