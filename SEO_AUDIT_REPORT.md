# Kevin Dsouza | Technical SEO audit

**Scope** · December 14–15, 2026, Eastern time. [Live portfolio](https://punkev.github.io/) compared with local branch `seo-optimization`, based on [330fc78](https://github.com/punkev/punkev.github.io/commit/330fc7893e7a9edb66c8145fa162daf8963340f0). See the [keyword map](SEO_KEYWORD_STRATEGY.md) and [owner setup and growth plan](SEO_GROWTH_ROADMAP.md).

## Executive assessment

The live redesign already had strong technical fundamentals. Its five canonical pages were reachable through ordinary links. The site returned usable HTML without client rendering and exposed the three active GIAC badges. No critical crawl blocker surfaced. Google’s live homepage lab test scored 100 across all four categories on both devices. This measures a limited set of page checks. Index inclusion, impressions, selected canonicals, relevant inbound links and recruiter discovery remain unverified.

The highest-value next action is to **verify the property in Google Search Console and Bing Webmaster Tools**, then inspect the root. If already indexed, use actual queries to choose the next case study. The local branch improves identity, links and research coverage without changing hosting or adding runtime dependencies. Nothing in this branch has been deployed.

## Findings in priority order

| Priority | Evidence and implication | Disposition |
| --- | --- | --- |
| Critical | No crawl-wide block, broken canonical destination, missing homepage HTML, mixed active resource or broken internal reference found in scope. | No emergency change. This does not exclude account-level indexing issues. |
| High | No owner-side evidence of Google or Bing coverage, chosen canonicals or search traffic. Public search alone cannot diagnose this. | Owner setup required. Public verification fields are ready in the generator. |
| High | Public profile identity is fragmented. A name search found multiple people, and the public GitHub profile returned “Kevin” with no portfolio hostname in the fetched HTML. | Local identity and publication name linked. Owner should align the public profile and website field. |
| High | The public capstone PDF includes student identifiers on its title slide. More discovery may expose those details to more viewers. | Original file preserved as requested. Review and arrange a redacted replacement with author credit before broad promotion. Excluding a file from Jekyll does not make a public repository private. |
| Medium | The résumé uses Senior Application Security Engineer. The original homepage title and introduction omitted seniority. GIAC and degrees had no structured relationship to the profile. | Updated title, role line and evidence. Retained the formal current Citi title in work history and Person.jobTitle. |
| Medium | Writing relied on PDFs and repeated project summaries. No separate HTML article explained a specific engineering decision. | Added a linked summary of the Northeastern reporting workflow, original team credit, project scope and limits. |
| Medium | 15 generated Home links used /index.html although the declared canonical was /. Both returned 200. | Zero links to this alias now. Kept the public filename for old bookmarks. |
| Medium | Lighthouse attributed forced layout to tab setup on Home and Experience. Career styles shipped on unrelated pages. | Used media queries for orientation, skipped the initial scroll reset, limited timeline CSS to two routes, and compacted inline decorative SVG. |
| Low | A few repeated PDF, project and certificate links were hard to distinguish out of context. Some research bylines used an abbreviated name. | Added specific document labels, clear link names and the published author name. |
| Low | Historical résumé links include HTTP and an older Scoutflo start date. An old assets/files README references resume.pdf. | The current site already uses HTTPS and the correct résumé path. Reconcile the source résumé against records before regenerating it. |

## Baseline and repeatable measurements

The public redesign was available before branch changes. A pre-edit HTTP check compared the live files with the baseline build, allowing CRLF/LF differences. A subsequent independent PageSpeed test still measured the unchanged public site. **The live score is not a result for the local branch.**

| Live homepage lab test | Performance | Accessibility | Best practices | SEO | LCP | CLS | Total blocking time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [Mobile](https://pagespeed.web.dev/analysis/https-punkev-github-io/m5ocx9oscsot1mq5mzuulg?form_factor=mobile) | 100 | 100 | 100 | 100 | 0.9 s | 0 | 0 ms |
| [Desktop](https://pagespeed.web.dev/analysis/https-punkev-github-io/m5ocx9oscsot1mq5mzuulg?form_factor=desktop) | 100 | 100 | 100 | 100 | 0.3 s | 0 | 0 ms |

PageSpeed Insights, December 14 at 9:50 PM EST, Lighthouse 13.8.0, initial visits. The public UI returned results despite an API rate limit. No real-user data appeared in either report.

### Local comparison

Chrome 158.0.8127.109, Lighthouse 13.8.0, same Windows host, loopback HTTP server, fresh navigation and simulated mobile throttling, with the desktop preset on Home. The local server does not model GitHub caching or compression. Mobile Home and About use per-metric medians of three runs on each version after an initial one-point shift. Other rows are single observations. Times rounded to the nearest millisecond. Scores are **performance / accessibility / best practices / SEO**.

| Route | Before | Local final | LCP ms before → final | CLS before → final | TBT ms before → final |
| --- | --- | --- | --- | --- | --- |
| Home mobile | 99 / 100 / 100 / 100 | 98 / 100 / 100 / 100 | 903 → 905 | 0.001753 → 0 | 147 → 159 |
| Home desktop | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 332 → 344 | 0.000708 → 0.000708 | 0 → 0 |
| About mobile | 99 / 100 / 100 / 100 | 99 / 100 / 100 / 100 | 1104 → 904 | 0 → 0 | 102 → 120 |
| Experience mobile | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 1098 → 1053 | 0.000046 → 0 | 115 → 69 |
| Projects mobile | 98 / 100 / 100 / 100 | 99 / 100 / 100 / 100 | 1121 → 904 | 0.000094 → 0 | 139 → 98 |
| Writing mobile | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 1088 → 905 | 0.000037 → 0 | 69 → 74 |
| Capstone mobile | New | 100 / 100 / 100 / 100 | — → 904 | — → 0 | — → 71 |

Home performance ranged from 99–99 before and 97–99 after. About ranged from 99–100 before and 96–99 after. The final Home median slipped one point. The TBT increases on Home and About merit a check on the deployed site. No repeat run fell below 95. A final mobile Home sample reached CLS 0.022, still below 0.1. Small changes cannot be confidently attributed to code alone. The forced-layout diagnostic cleared on both affected routes.

**Field Core Web Vitals remain unknown.** LCP and CLS above are lab observations. A page-load test has no representative user interactions and TBT cannot substitute for INP. Check the 75th percentile for mobile and desktop separately when CrUX has sufficient samples. Targets are LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1. [Web Vitals definitions](https://web.dev/articles/vitals)

### Resource review

- Local homepage transfer measured 123,093 → 120,463 bytes, down 2,630 bytes (2.1%). Shared CSS fell from 26,959 to 23,865 bytes. The additional 4,092-byte timeline sheet loads in parallel on Experience and Background. Home DOM went from 331 to 332 elements. The largest canonical DOM in the mobile sample was Experience with 477.
- One shared stylesheet still blocks initial paint intentionally. It provides critical layout and prevents an unstyled first paint. Some styles cover responsive layouts, hidden tabs, the terminal or other routes. Remaining per-page unused CSS warnings and minification opportunities are diagnostics, not proof that those rules are dead. Avoid runtime CSS injection. Revisit splitting if the shared file grows.
- Two local WOFF2 fonts use swap. Both are visible above the fold and now preloaded. JavaScript is local and deferred. No third-party scripts, tracking, new packages in the site, or large hero images. Interaction remains available through normal links and native disclosure elements when scripting is disabled.
- No raster content images are requested for the initial view. Decorative vector icons are hidden from assistive technology. The large legacy PNG thumbnails and older icon files remain at their current paths without being fetched for initial display. The active icon is SVG. The existing 1200 × 630 PNG has explicit Open Graph dimensions and image descriptions for social sharing. PDF downloads are user initiated. Adding lazy-loading or format conversion to unused files would not improve LCP.

## Crawlability, links and rendering

A 30-target public HTTP sample covered generated routes, selected variants, dependencies, files, the repository and outbound destinations. The repository review covered the tracked tree, static generator, styles and scripts, route templates, host configuration, checks, assets, résumé and source reports. The legacy scripts submodule is a separate repository excluded from the build. No submodule code was needed or executed.

| Check | Public baseline | Local final |
| --- | --- | --- |
| Pages and sitemap | 7 HTML files, 5 canonical sitemap URLs | 8 HTML files, 6 canonical URLs, 0 orphans |
| HTML checks | 174 local reference occurrences passed | 212 passed, including repeated links and static assets |
| Titles and descriptions | 7 distinct nonempty pairs | 8 distinct pairs, one H1 and main landmark per file, no heading jumps |
| Canonical and schema | Five indexable graphs, no missing canonical among eligible pages | Six graphs and self-canonicals, plus one canonical alias and one noindex error template |
| Internal discovery | All original destinations available through initial HTML | Six canonical pages reachable from / without JS. The new article is linked from Home, Writing and Projects. |
| Local HTTP crawl | Public URLs sampled separately | 16 unique paths discovered from HTML/CSS, 22 successful responses including explicit supplemental checks, 59 valid fragment occurrences, 3 expected 404 tests |
| Mixed content | None found in tested HTML and CSS | No HTTP resource dependencies or third-party active assets |

- The live root, /index.html, /about.html, /experience.html, /background.html, /projects.html, /blogs.html, /404.html, /robots.txt and /sitemap.xml returned 200. All four linked PDFs, the social card, SVG favicon, JS, CSS and both fonts matched baseline content. HTTP Home followed one redirect to HTTPS. No canonical destination required a redirect.
- A made-up path returned 404 with the custom body. Direct /404.html is a real file and returns 200 with noindex. /projects returned 200 with the same length as /projects.html. /about.html/ returned 404. Use explicit .html links for subpages, no trailing slash. Static hosting can expose aliases. Keep absolute canonical tags, internal links and sitemap aligned. The legacy /background.html points to /experience.html and stays outside the sitemap. No JavaScript redirects.
- GitHub and all three individual Credly URLs returned 200. LinkedIn returned 999 to the automated fetch. A public search result matched the expected name and employer, but the destination still requires a manual signed-out check. Five unique external HTTPS destinations appeared in the local crawl. Email links were checked as links only.
- The production build was served from dist on loopback. The HTTP test followed HTML and CSS references, checked returned bytes, canonical reachability, anchors, the alias, the root filename, sitemap, robots, preview image, and error page. An unknown nested path, the audit report and internal notes all returned the expected custom 404 locally. The three audit documents are explicitly excluded from Jekyll and are never copied into dist. They would remain visible in a public Git repository after a push.
- Browser checks used Playwright Core 1.66.0 with local Chrome, 320, 375, 390, 768, 1024 and 1440 CSS pixels, reduced motion, and JavaScript disabled at 375. All 48 final page/viewport combinations loaded without horizontal page overflow or captured page errors. The 42 baseline combinations also passed. axe-core 4.14.1 found zero violations in the selected WCAG A/AA checks at 390 and 1440 across all pages. This is not a complete manual accessibility certification.
- Desktop and phone interactions exercised the workflow, arrow keys, timeline deep links, opening and closing project details, terminal commands, Escape and custom error recovery. The mobile menu navigated to About. All six career panels and three workflow steps were visible without JS. Screenshots were reviewed for Home, About, Writing and capstone layouts. The article identifies Writing as the current section and its own breadcrumb as the current page.

## Entity, structured data and AI discovery

JSON-LD was parsed from the generated HTML. The local checker validated canonical references, credentials against visible links, report authors against the displayed bylines, the article source, breadcrumbs and project anchors. An independent comparison with the [Schema.org JSON-LD vocabulary](https://schema.org/version/latest/schemaorg-current-https.jsonld) checked term existence, inherited property domains, and explicitly typed nested object ranges. Before, 9 distinct types and 19 properties were used. After, 14 types and 28 properties were used. No mismatches were found in those checks. This is not a Google rich-result verdict. Test the live URLs after publication.

| Route | Entity model and evidence |
| --- | --- |
| Home | ProfilePage → Person, plus WebSite. Stable #kevin-dsouza ID, GitHub and LinkedIn sameAs, publishing name and handle, actual VP title, Citibank Organization and areas of expertise. |
| About | AboutPage tied to the same person, two CollegeOrUniversity alumni relationships, two degree credentials and three active certification credentials. GIAC badge links are credential URLs, not identity profiles. Security+ and CEH remain labeled expired and excluded from active credentials. |
| Experience | WebPage with the same author and site references. Employer chronology, co-op and volunteer status are readable HTML. Previous roles are not presented as current employers. |
| Projects | CollectionPage with ItemList references to seven case study anchors. No false public repository links for internal projects. |
| Writing | CollectionPage with three Report entries for the PDFs and an article reference. Report is a Schema.org Article subtype. Author arrays retain the team members. Kevin Shaun Dsouza is linked to the same person as Kevin Dsouza. |
| Capstone | Article with author, main page, source presentation, section and headline. The summary is written for Kevin’s review in his voice. The project dates are not publication dates. No invented publication history, personal portrait, article-specific image or endorsement. |
| Other routes | BreadcrumbList on canonical subpages, including Home → Writing → capstone. No competing graph on Background or 404. |

The wildcard robots rule allows crawling and names the absolute HTTPS sitemap. It does not exclude Googlebot, Bingbot, OAI-SearchBot or PerplexityBot. This demonstrates policy readiness only. Actual crawl, indexing or citations by Google AI features, ChatGPT Search, Perplexity or Copilot were not verified. Stable entity links, direct summaries, visible evidence and full source credits are useful for retrieval. No hidden answer blocks or bot-specific alternate copy were added. Google’s guidance says no separate AI text file is required. A second manually maintained llms.txt would duplicate the sitemap and risk stale claims, so none was added.

## Authority and comparison

A limited public search identified a matching LinkedIn profile and GWEB reference. The GitHub profile and three badge destinations were reachable. A credential URL linked from the site is outbound evidence. The sample did not establish a count of inbound links, profile-to-portfolio links, search volume, domain authority or keyword positions. An earlier Google site query showed no documents before the current deployment. A fresh check was blocked when automatic approval review reached its limit. Bing showed a challenge. Neither observation determines current index status. Use the owner consoles for that decision.

These are qualitative reference sites selected for observable publishing practices. Their rankings, private traffic and conversion rates were not measured.

| Public example | Observed practice | Adaptation for Kevin |
| --- | --- | --- |
| [Troy Hunt](https://www.troyhunt.com/) | Short first-person introduction ties a named project to dated writing. | Lead with one attributable project, then a public explanation. The capstone is the first example. Show SAGE only at a non-confidential level. |
| [Daniel Miessler](https://danielmiessler.com/) | Projects, ideas, blog and profile are distinct destinations. | Keep case studies and writing separate. Connect related work directly. Add one original AI review rubric when ready. |
| [Bruce Schneier](https://www.schneier.com/) | Persistent archives distinguish essays, news, books and talks. | Maintain stable topic-specific URLs and credited sources. Create a talks section only with verifiable appearances. |

## Change inventory and reproduction

| Files | Change |
| --- | --- |
| src/content.mjs | Résumé-backed senior positioning, technical copy, PDF labels, author identity and capstone narrative. |
| src/render.mjs | Canonical root links, document and badge labels, direct cross-links, early local styles and font discovery, compact SVG, semantic article and breadcrumbs. |
| src/seo.mjs | Titles, descriptions, same-site relationships, credential, education, project and research markup, article social type, optional public owner verification fields. |
| assets/css/site.css, assets/css/career.css | Article layout, compact mobile typography, scoped timeline rules. |
| assets/js/app.js | Removed unnecessary geometry reads on initial selection, aligned terminal role and research link. |
| tooling/build.mjs, tooling/check.mjs, tooling/check.py | New static route, badge IDs, link-graph reachability, hierarchy, graph and social parity, CSS and deployment exclusions. |
| index.html, about.html, experience.html, background.html, projects.html, blogs.html, 404.html, scanner-research.html, sitemap.xml | Generated outputs. Original robots.txt rebuilt with unchanged valid contents. |
| _config.yml, README.md | Hosting exclusions, page and ownership instructions. |
| SEO_AUDIT_REPORT.md, SEO_KEYWORD_STRATEGY.md, SEO_GROWTH_ROADMAP.md | Evidence, query targeting and execution plan. |

With Node 20+ and Python 3.9+, run `npm run build`, `npm run check` and `npm run dev`. Open the printed loopback URL. For comparable lab tests, run Lighthouse 13.8.0 on the root and canonical routes in Chrome, selecting performance, accessibility, best practices and SEO, with mobile defaults and a desktop Home pass. Use identical conditions for both revisions and report medians for variable results. The browser, Lighthouse, PDF extraction and vocabulary tools ran separately from the site. They are not build or runtime dependencies. No paid tools or tracking were introduced.

## Primary guidance

- Google Search Central — [canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [profile pages](https://developers.google.com/search/docs/appearance/structured-data/profile-page), [articles](https://developers.google.com/search/docs/appearance/structured-data/article), [generative AI guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).
- Microsoft — [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a), [URL Inspection](https://www.bing.com/webmasters/help/url-inspection-55a30305), [AI Performance](https://www.bing.com/webmasters/help/?topicid=9f8e7d6c).
- [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots), [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers), [Schema.org Report](https://schema.org/Report) and [credential definition](https://schema.org/EducationalOccupationalCredential).
