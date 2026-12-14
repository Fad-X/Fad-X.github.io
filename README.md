# Fad-X.github.io

> Personal site and security portfolio of **Fadilulah Ajeigbe (Fad-X)**: offensive security, purple teaming, DFIR, and detection engineering.

**Live:** https://fad-x.github.io

## What's here

A hand-built, dependency-free portfolio page (raw HTML + CSS, futuristic dark theme) served by GitHub Pages. Content: profile, security tooling projects, CTF write-ups, lab builds, and contact links.

## Structure

```
index.html          the site
assets/css/main.css theme
assets/favicon.svg  favicon
_config.yml         Jekyll config (sitemap generation only)
.github/workflows/  link-checker CI
```

## Development

Static site: open `index.html` in a browser, or serve locally:

```sh
python3 -m http.server 8000
```

Pushes to `main` deploy to the live site via GitHub Pages.

## Licence

Content © Fadilulah Ajeigbe. Links to the write-ups and projects are welcome; ask before reusing text.
