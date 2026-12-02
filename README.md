# NIK DANIEL — Cybersecurity Portfolio

A plain HTML/CSS/JS site styled after the 1990s corporate home page. It needs no build step and no frameworks.

## Viewing it

- Open `index.html` in a browser. It works from the file system.
- Or serve the folder with a local server: `python -m http.server 8000`, then visit http://localhost:8000
- To publish, upload the whole folder to any static host, such as GitHub Pages, Netlify or Cloudflare Pages.

## Publishing on GitHub Pages

1. Push this folder to a GitHub repository. Name it `<username>.github.io` to get the address `https://<username>.github.io`.
2. In the repository, open Settings → Pages. Set Source to "Deploy from a branch", choose `main` and `/ (root)`, and click Save.
3. For a custom domain, add DNS records at your domain registrar:
   - four `A` records for `@`, pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`
   - a `CNAME` record for `www`, pointing to `<username>.github.io`

   Then enter the domain in Settings → Pages → Custom domain. Once DNS is working, tick "Enforce HTTPS". Also verify the domain in your account settings to prevent domain takeover.

The `.nojekyll` file tells GitHub Pages to serve files as they are. Without it, files starting with `_`, such as the `_template.html` files, would be skipped. After you push a change, the live site updates in about a minute.

## Folder structure

```
index.html                 Home page / main directory
css/style.css              All styling (colours are at the top)
js/data.js                 THE REGISTRY: every writeup, note and log entry
js/main.js                 Builds lists, "Updated" dates and search from data.js
pages/*.html               The 4 main pages (about, writeups, research, contact) + search, disclaimer
pages/tryhackme/           TryHackMe writeups      (_template.html inside)
pages/ctf/                 CTF writeups            (_template.html inside)
pages/osint/               OSINT investigations    (_template.html inside)
pages/projects/            Projects                (_template.html inside)
pages/threat-intel/        Threat intelligence     (_template.html inside)
pages/networking/          Linux & networking reference notes
assets/images/             Images; screenshot-placeholder.svg
assets/images/screenshots/ Put your screenshots here
```

## Adding a writeup, investigation, project or research note

1. Copy the `_template.html` in the matching folder and give it a new name, for example `pages/tryhackme/nmap.html`.
2. Fill in every `[placeholder]`.
3. Open `js/data.js`, copy an existing block, and edit it:

```js
{
  section: "tryhackme", category: "Networking",
  title: "Nmap",
  url: "pages/tryhackme/nmap.html", date: "2027-01-10", meta: "Easy",
  tags: ["nmap", "scanning"],
  summary: "Host discovery and port scanning techniques."
},
```

That one entry makes the item appear on its section page, updates the "Updated" date on the home page, and makes it searchable.

The `category` value must match a heading on the section page exactly. The CTF categories are: Web Exploitation, Cryptography, Forensics, OSINT, Reverse Engineering, Linux and Networking.

## Adding a SOC learning-log entry

1. In `pages/writeups.html`, copy the block between `ENTRY START` and `ENTRY END`, paste it at the top, change the `id` to `log-YYYY-MM-DD`, and fill in the rows.
2. Add a matching entry to `js/data.js` with `section: "soc-journey"` and `url: "pages/writeups.html#log-YYYY-MM-DD"`.

## Replacing the example content

- Search the project for `example` and `[`. Example entries carry a red "EXAMPLE" notice box and `example: true` in `data.js`.
- Delete the notice box and the `example: true` line once the content is real.
- Fill in the placeholders in `about.html` (including skills and certifications) and `contact.html`. Never list a certification you have not earned.

## Colours

The site uses black text with classic blue and purple links. To use the reference site's exact palette (navy text, purple links), change the three variables at the top of `css/style.css`, as described in the comment there.
