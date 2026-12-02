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

  /* One list item: linked title, then a small line of details */
  function entryItem(e, opts) {
    opts = opts || {};
    var li = document.createElement("li");
    /* Only site-relative paths become links: no "javascript:", "data:" or
       "//other-site" URLs, even if one slipped into data.js. */
    var safe = typeof e.url === "string" && !/^\s*([a-z][a-z0-9+.-]*:|\/\/|\\)/i.test(e.url);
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
    /* Search input is untrusted. It is capped, stripped of control characters,
       and only ever written to the page as plain text (textContent / .value). */
    var q = (params.get("q") || "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, 100);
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

  renderLists();
  renderUpdated();
  renderModified();
  renderCopyright();
  runSearch();
})();
