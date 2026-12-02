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
   ========================================================================== */
window.ARCHIVE = [

  /* ---- Linux & Networking documentation -------------------------------------- */
  {
    section: "networking", category: "Linux",
    title: "Linux Commands Reference",
    url: "pages/networking/linux-commands.html", date: "2026-12-03",
    tags: ["linux", "bash", "grep", "find", "chmod", "ps"],
    summary: "Everyday Linux commands grouped by task, with SOC-relevant notes."
  },
  {
    section: "networking", category: "Linux",
    title: "The Linux File System",
    url: "pages/networking/linux-filesystem.html", date: "2026-12-03",
    tags: ["linux", "fhs", "permissions", "chmod", "/etc", "/var/log"],
    summary: "Directory layout, permissions and the files an analyst checks first."
  },
  {
    section: "networking", category: "Networking",
    title: "Network Protocols",
    url: "pages/networking/network-protocols.html", date: "2026-12-03",
    tags: ["osi", "tcp/ip", "arp", "icmp", "http", "tls", "ssh", "smb"],
    summary: "The OSI and TCP/IP models and the protocols that matter most to defenders."
  },
  {
    section: "networking", category: "Networking",
    title: "Common Ports",
    url: "pages/networking/common-ports.html", date: "2026-12-03",
    tags: ["ports", "services", "nmap", "firewall"],
    summary: "Well-known ports, their services and what to watch for."
  },
  {
    section: "networking", category: "Networking",
    title: "TCP vs UDP",
    url: "pages/networking/tcp-vs-udp.html", date: "2026-12-03",
    tags: ["tcp", "udp", "handshake", "transport layer"],
    summary: "Connection-oriented versus connectionless transport, side by side."
  },
  {
    section: "networking", category: "Networking",
    title: "DNS Resolution",
    url: "pages/networking/dns-resolution.html", date: "2026-12-03",
    tags: ["dns", "resolver", "dig", "nslookup", "records"],
    summary: "How a name becomes an address, record types and DNS abuse to look for."
  },
  {
    section: "networking", category: "Networking",
    title: "Network Troubleshooting",
    url: "pages/networking/troubleshooting.html", date: "2026-12-03",
    tags: ["ping", "traceroute", "ss", "netstat", "tcpdump", "curl"],
    summary: "A bottom-up checklist and the commands for each step."
  }

];
