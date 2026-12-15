# Kevin Dsouza · Application Security Portfolio

A static portfolio for Kevin Dsouza’s application security career, technical projects, research, writing, and credentials. A small Node.js generator produces the GitHub Pages files and a standalone `dist/` preview. The site uses native HTML, CSS, and JavaScript with self-hosted assets.

## Local preview

Use Node.js 20 or later and Python 3.9 or later. The project has zero npm dependencies.

```sh
npm run build
npm run check
npm run dev
```

Open the loopback URL printed by the server. The default is `http://127.0.0.1:4173/`. The server selects the next available port when needed.

| Page | Route |
| --- | --- |
| Home | `/` |
| About & credentials | `/about.html` |
| Experience | `/experience.html` |
| Projects & research | `/projects.html` |
| Writing | `/blogs.html` |
| Northeastern capstone reporting summary | `/scanner-research.html` |
| Legacy experience alias | `/background.html` |
| Error page | `/404.html` or an unknown path |

## Update the site

| File | Purpose |
| --- | --- |
| `src/content.mjs` | Resume-backed profile, career, skills, certifications, projects, and writing |
| `src/render.mjs` | Public page templates, navigation, and shared HTML |
| `src/seo.mjs` | Titles, descriptions, canonical URLs, JSON-LD, social metadata, and crawler configuration |
| `assets/css/site.css` | Dark theme, design tokens, component styles, and responsive layouts |
| `assets/css/career.css` | Timeline and role panels, loaded on Experience and its legacy URL |
| `assets/js/app.js` | Mobile navigation, portfolio terminal, career selection, project links, and architecture diagram |
| `assets/files/` | Resume and original research reports |
| `assets/images/social-preview.png` | 1200 × 630 portfolio preview card |

Run `npm run build` after editing. Commit the regenerated root HTML, `sitemap.xml`, and `robots.txt` alongside the source. `dist/` is ignored by Git. The former experience route still serves the career page and uses `/experience.html` as its canonical URL. Both the static output and Jekyll configuration exclude the tracked NetBrain source notes from the website.

The portfolio uses native links and disclosure controls for core content. JavaScript enhances the experience selector, diagram, and terminal. The layouts honor reduced-motion preferences, and the available terminal commands are a local allowlist. Terminal input is displayed as text.

## Validation

`npm run check` checks JavaScript syntax, resume-backed chronology and credential status, generated page parity, local routes and anchors, image attributes, accessible control references, metadata, structured data, the sharing image, and sitemap and robots consistency. The Python script uses the standard library. Set `PYTHON` to the Python executable if needed.

Use the local HTTP preview for browser checks. Include direct career and project links, the mobile menu, keyboard navigation, the terminal, diagram selection, reduced motion, and the real error response. Local Lighthouse runs provide lab scores. Field Core Web Vitals and search indexing require a live deployment.

## Search visibility

Read the [audit](SEO_AUDIT_REPORT.md), [keyword map](SEO_KEYWORD_STRATEGY.md) and [90-day roadmap](SEO_GROWTH_ROADMAP.md) before changing canonical URLs. These repository documents are excluded from the Pages build. Do not add private account exports to a public repository.

The sitemap contains six canonical HTTPS URLs. Link Home to `/` and the career timeline to `experience.html`. Keep legacy routes available. The generated writing index links to the original PDFs and the capstone summary. For a new article, add original content, matching page metadata, a renderer and build entry, contextual HTML links and expected route checks. Use real publication dates only.

For ownership verification, set the public `verification.google` or `verification.bing` content value in `src/seo.mjs`, then rebuild and check. Empty values emit no tags. Existing settings in `_config.yml` do not populate the generated page head. Publish only after approval, then verify with the provider. No runtime analytics or external scripts are required.

## Content and assets

The CV and documented site corrections back the career history. Citi’s VP role starts in May 2026 and the AVP role runs from February 2023 to May 2026. The site retains its corrected June 2018 Scoutflo start date. The preserved resume PDF gives June 2019. The Northeastern ITS capstone was unpaid volunteer research. Security+ and CEH are marked expired. The writing page credits the authors of the original reports in its reading list and structured data. Internal professional tooling is described at a high level.

The existing resume PDF and research reports are maintained under `assets/files/`. The following commands use ReportLab to regenerate the resume from a future Markdown CV.

```sh
python tooling/resume.py path/to/updated-cv.md assets/files/kevin-dsouza-resume.pdf
npm run build
```

Lucide icons are vendored under `assets/icons/LICENSE`. DM Sans and IBM Plex Mono are distributed under their respective SIL Open Font License files in `assets/fonts/`. The original report thumbnail files remain available at their existing paths. Report cards use lightweight, decorative artwork.

## Hosting

GitHub Pages serves the generated root files. The existing Sites manifest points to the standalone `dist/` build. Both build targets use the same templates and assets. The production canonical host is `https://punkev.github.io/`.
