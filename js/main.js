/* ==========================================================================
   main.js — small helpers for the archive.
   - Fills <ul data-section="..."> lists from js/data.js
   - Writes "Updated <date>" notes on the home page
   - Runs the search page (pages/search.html)
   - Prints "page last updated" in footers
   Everything still reads fine with JavaScript off; lists just show a note.
   ========================================================================== */
(function () {
  "use strict";

  /* Clickjacking guard: GitHub Pages can't send X-Frame-Options, so if
     another site loads this page inside a frame, hide it and break out. */
  if (window.top !== window.self) {
    document.documentElement.style.display = "none";
    try { window.top.location = window.self.location.href; } catch (err) { /* blocked: stay hidden */ }
    return;
  }

  var root = document.body.getAttribute("data-root") || "";
  var archive = window.ARCHIVE || [];

  var SECTION_NAMES = {
    "soc-journey": "SOC Learning Log",
    "tryhackme": "TryHackMe Writeups",
    "ctf": "CTF Writeups",
    "osint": "OSINT Investigations",
    "projects": "Cybersecurity Projects",
    "networking": "Linux & Networking",
    "threat-intel": "Threat Intelligence Research"
  };

  var MONTHS = ["January", "February", "March", "April", "May", "June", "July",
    "August", "September", "October", "November", "December"];

  function fmtDate(iso) {
    if (!iso) return "";
    var p = iso.split("-");
    if (p.length !== 3) return iso;
    return MONTHS[parseInt(p[1], 10) - 1] + " " + parseInt(p[2], 10) + ", " + p[0];
  }

  function byDateDesc(a, b) {
    return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
  }

  function text(tag, value, cls) {
    var node = document.createElement(tag);
    node.textContent = value;
    if (cls) node.className = cls;
    return node;
  }

  /* Only site-relative paths become links: no "javascript:", "data:" or
     "//other-site" URLs, even if one slipped into data.js. Browsers drop tabs,
     newlines and control characters and treat "\" like "/" inside URLs, so
     those are refused outright, then the final address must stay on this site. */
  function isSafePath(url) {
    if (typeof url !== "string" || !url) return false;
    if (/[\u0000- \u007f\\]/.test(url)) return false;
    if (/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(url)) return false;
    try {
      var u = new URL(root + url, window.location.href);
      return u.origin === window.location.origin && /^https?:$/.test(u.protocol);
    } catch (err) { return false; }
  }

  /* One list item: linked title, then a small line of details */
  function entryItem(e, opts) {
    opts = opts || {};
    var li = document.createElement("li");
    var safe = isSafePath(e.url);
    var a = document.createElement(safe ? "a" : "span");
    if (safe) a.href = root + e.url;
    a.textContent = e.title;
    li.appendChild(a);
    if (e.example) li.appendChild(document.createTextNode(" (example)"));

    var bits = [];
    if (opts.showSection && SECTION_NAMES[e.section]) bits.push(SECTION_NAMES[e.section]);
    if (e.category && !opts.hideCategory) bits.push(e.category);
    if (e.meta) bits.push(e.meta);
    if (e.date) bits.push(fmtDate(e.date));
    if (bits.length) {
      li.appendChild(document.createElement("br"));
      li.appendChild(text("span", bits.join(" — "), "small"));
    }
    if (opts.showSummary && e.summary) {
      li.appendChild(document.createElement("br"));
      li.appendChild(text("span", e.summary));
    }
    return li;
  }

  /* <ul data-section="ctf" data-category="Cryptography" data-order="asc"> */
  function renderLists() {
    var lists = document.querySelectorAll("ul[data-section]");
    for (var i = 0; i < lists.length; i++) {
      var ul = lists[i];
      var section = ul.getAttribute("data-section");
      var category = ul.getAttribute("data-category");
      var items = archive.filter(function (e) {
        return e.section === section && (!category || e.category === category);
      });
      if (ul.getAttribute("data-order") === "list") {
        /* keep the order written in data.js */
      } else {
        items.sort(byDateDesc);
      }
      ul.textContent = "";
      if (!items.length) {
        var none = document.createElement("li");
        none.appendChild(text("i", "No entries yet."));
        ul.appendChild(none);
        continue;
      }
      for (var j = 0; j < items.length; j++) {
        ul.appendChild(entryItem(items[j], { hideCategory: !!category }));
      }
    }
    hideEmpty(lists);
  }

  /* Hide sub-headings that have no entries yet. If a whole section is empty,
     keep one "No entries yet." line so the section doesn't look broken.
     Headings come back on their own once an entry is added to data.js. */
  function hideEmpty(lists) {
    var bySection = {};
    for (var i = 0; i < lists.length; i++) {
      var s = lists[i].getAttribute("data-section");
      (bySection[s] = bySection[s] || []).push(lists[i]);
    }
    Object.keys(bySection).forEach(function (s) {
      var group = bySection[s];
      var empty = group.filter(function (ul) { return !ul.querySelector("a"); });
      var allEmpty = empty.length === group.length;
      empty.forEach(function (ul, n) {
        var h = ul.previousElementSibling;
        if (h && /^H[3-6]$/.test(h.tagName)) h.hidden = true;
        if (!(allEmpty && n === 0)) ul.hidden = true;
      });
    });
  }

  /* <span data-updated="tryhackme ctf"></span>  ->  "Updated September 2, 2026"
     (one or more space-separated sections; shows the newest date among them) */
  function renderUpdated() {
    var spots = document.querySelectorAll("[data-updated]");
    for (var i = 0; i < spots.length; i++) {
      var sections = spots[i].getAttribute("data-updated").split(/\s+/);
      var latest = "";
      archive.forEach(function (e) {
        if (sections.indexOf(e.section) !== -1 && e.date > latest) latest = e.date;
      });
      if (latest) spots[i].textContent = "Updated " + fmtDate(latest);
    }
  }

  /* Copyright line: "2026" this year, then "2026-2027" and so on. */
  function renderCopyright() {
    var spots = document.querySelectorAll("[data-copyright]");
    var start = 2026, now = new Date().getFullYear();
    if (now <= start) return;
    for (var i = 0; i < spots.length; i++) spots[i].textContent = start + "–" + now;
  }

  function renderModified() {
    var spots = document.querySelectorAll("[data-modified]");
    if (!spots.length) return;
    var d = new Date(document.lastModified);
    if (isNaN(d.getTime())) return;
    var label = MONTHS[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear();
    for (var i = 0; i < spots.length; i++) spots[i].textContent = label;
  }

  /* ---- Search (pages/search.html) ---------------------------------------- */
  function runSearch() {
    var form = document.getElementById("search-form");
    var out = document.getElementById("search-results");
    if (!form || !out) return;

    var params = new URLSearchParams(window.location.search);
    /* Search input is untrusted. It is capped, stripped of control characters
       and of invisible / right-to-left override characters (which can make
       echoed text read backwards), and only ever written to the page as plain
       text (textContent / .value). */
    var q = (params.get("q") || "")
      .replace(/[\u0000-\u001f\u007f-\u009f​-‏‪-‮⁠-⁩﻿]/g, " ")
      .replace(/\s+/g, " ").trim().slice(0, 100);
    var section = params.get("section") || "";
    if (!Object.prototype.hasOwnProperty.call(SECTION_NAMES, section)) section = "";
    form.elements.q.value = q;
    if (form.elements.section) form.elements.section.value = section;

    var terms = q.toLowerCase().split(/\s+/).filter(Boolean).slice(0, 10);
    var results = archive.filter(function (e) {
      if (section && e.section !== section) return false;
      var hay = [e.title, e.summary, e.category, e.meta, SECTION_NAMES[e.section],
        (e.tags || []).join(" ")].join(" ").toLowerCase();
      for (var i = 0; i < terms.length; i++) {
        if (hay.indexOf(terms[i]) === -1) return false;
      }
      return true;
    }).sort(byDateDesc);

    out.textContent = "";
    var count = results.length + (results.length === 1 ? " document" : " documents");
    var heading = q
      ? count + " found for “" + q + "”" + (section ? " in " + SECTION_NAMES[section] : "") + "."
      : "Complete archive index — " + count + (section ? " in " + SECTION_NAMES[section] : "") + ".";
    out.appendChild(text("p", heading));

    if (!results.length) {
      out.appendChild(text("p", "Try fewer or different words, e.g. “nmap”, “phishing” or “linux”."));
      return;
    }
    var ol = document.createElement("ol");
    ol.className = "entry-list";
    results.forEach(function (e) {
      ol.appendChild(entryItem(e, { showSection: true, showSummary: true }));
    });
    out.appendChild(ol);
  }

  /* ---- Flag hunt (pages/flags.html) --------------------------------------
     Only SHA-256 hashes of the flags live here, so reading this file does
     not give them away. */
  var FLAG_HASHES = [
    "42b67e69557e769a6b0f2c959d57808e40c339b9e30e688c800ff37987adadcc",
    "02bfa5272f5bbd9de0d3b9a5ac8b6469e073aca48472554bd0ed166c9412ab54",
    "471610d4bffb5cb3dc6f2528b6b91900e450acb68cd80cb7a2118cbf26dfa117"
  ];
  var FLAG_KEY = "nd-flags";

  function loadFound() {
    try {
      var v = JSON.parse(localStorage.getItem(FLAG_KEY) || "[]");
      return Array.isArray(v) ? v.filter(function (n) { return n === 1 || n === 2 || n === 3; }) : [];
    } catch (err) { return []; }
  }

  function saveFound(found) {
    try { localStorage.setItem(FLAG_KEY, JSON.stringify(found)); } catch (err) { /* private mode */ }
  }

  function sha256Hex(str) {
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(str)).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) {
        return ("0" + b.toString(16)).slice(-2);
      }).join("");
    });
  }

  function showFlags(found) {
    for (var n = 1; n <= 3; n++) {
      var cell = document.getElementById("flag-status-" + n);
      if (cell) cell.textContent = found.indexOf(n) !== -1 ? "Found" : "Not yet";
    }
    var total = document.getElementById("flag-total");
    if (total) {
      total.textContent = found.length === 3
        ? "All 3 flags found. Well done. Tell me on the Contact page if you liked it."
        : found.length + " of 3 flags found.";
    }
  }

  function runFlags() {
    var form = document.getElementById("flag-form");
    var msg = document.getElementById("flag-msg");
    if (!form || !msg) return;
    showFlags(loadFound());
    if (!window.crypto || !crypto.subtle) {
      msg.textContent = "This browser cannot check flags (needs HTTPS).";
      return;
    }
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var guess = String(form.elements.flag.value || "").trim().slice(0, 100);
      if (!guess) return;
      sha256Hex(guess).then(function (hex) {
        var n = FLAG_HASHES.indexOf(hex) + 1;
        if (!n) { msg.textContent = "Not a flag. Keep looking."; return; }
        var found = loadFound();
        if (found.indexOf(n) === -1) found.push(n);
        saveFound(found);
        msg.textContent = "Correct! That is flag " + n + ".";
        form.elements.flag.value = "";
        showFlags(found);
      });
    });
  }

  /* Hello for people who open the console */
  if (window.console && console.log) {
    console.log("%cNIK DANIEL", "font: bold 20px 'Times New Roman'; color: #000080;");
    console.log("Hi, you opened the console. Flag 2 of 3: ND{c0ns0l3_0p3n3d}\n" +
      "Last one: what do robots get told not to read?\nSubmit flags at /pages/flags.html");
  }

  renderLists();
  runFlags();
  renderUpdated();
  renderModified();
  renderCopyright();
  runSearch();
})();
