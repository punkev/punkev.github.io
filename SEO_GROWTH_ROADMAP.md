# Organic search roadmap | Kevin Dsouza

Prepared December 15, 2026. Day 1 starts when Kevin approves publication. The SEO branch is local. No webmaster accounts, profiles, submission queues, or external sites were changed. See [measured results](SEO_AUDIT_REPORT.md) and the [keyword map](SEO_KEYWORD_STRATEGY.md).

**First decision** — confirm whether Google and Bing have indexed the current homepage. The existing site is publicly accessible and already scores well. Index coverage, selected canonicals and real queries will tell you whether to focus on discovery, page relevance or search snippets.

## Owner setup

### Google Search Console

1. Sign in at [Search Console](https://search.google.com/search-console/) with the account that will retain ownership. Select the existing property or add a **URL-prefix** property for `https://punkev.github.io/`. Include HTTPS and the trailing slash. A Domain property for github.io would require DNS control you do not have.
2. If already verified, preserve the existing method. Otherwise choose **HTML tag**. Copy only the public `content` value. Set `verification.google` in [src/seo.mjs](src/seo.mjs). The renderer emits a homepage meta tag only when a value is present. No account password, API key, or OAuth token is needed in Git.
3. Run `npm run build` and `npm run check`. Review the generated homepage. After a separately approved deployment, view the public homepage source, confirm the tag and click **Verify**. Leave it in place across releases.
4. In **Sitemaps**, submit [sitemap.xml](https://punkev.github.io/sitemap.xml) once. Enter only `sitemap.xml` when the host is prefilled. Check the last read date, status and discovered count. Expect five URLs on the audited live version and six once this branch ships.
5. In **URL Inspection**, inspect the HTTPS root. Record indexed status, last crawl, crawl permission, fetch result and both declared and Google-selected canonicals. Run **Test live URL** to check the current response. This live test alone does not confirm index inclusion.
6. After publication, inspect the capstone page and the other four canonical routes. Request indexing for a newly published or materially updated URL if appropriate. Do not repeatedly resubmit the same page. Leave /index.html, /background.html and /404.html out of the submission list.
7. Review **Page indexing**, **Core Web Vitals**, **Links**, **Security issues** and **Manual actions**. Save the first performance export before any further edits. If the counters are empty, log that as insufficient data.

[Google ownership verification](https://support.google.com/webmasters/answer/9008080) · [Search Console overview](https://developers.google.com/search/docs/monitor-debug/search-console-start) · [Recrawl guidance](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl) · [Rich Results Test](https://search.google.com/test/rich-results)

### Bing Webmaster Tools

1. Sign in at [Bing Webmaster Tools](https://www.bing.com/webmasters/). Import the verified Search Console property if you choose to share that access. Otherwise add the HTTPS URL manually.
2. For independent verification use the HTML meta option. Put the public `msvalidate.01` content in `verification.bing` in the same source file. Both tags can ship together. Build, check, obtain publication approval and verify only once the live source contains the value.
3. Check **Sitemaps** after import. Submit the same full sitemap URL if missing. Use **URL Inspection** to check crawl, indexing, markup and canonical signals. Test the live URL separately and request indexing for changed canonical pages when appropriate.
4. Use **Search Performance** and **Backlinks** for monthly exports. Review **AI Performance** if populated. Record cited URLs, citations and grounding queries independently from search clicks. No IndexNow key or automated submission hook is necessary for this small, infrequently updated site.

[Bing verification](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b) · [Sitemaps](https://www.bing.com/webmasters/help/sitemaps-3b5cf6ed) · [URL Inspection](https://www.bing.com/webmasters/help/url-inspection-55a30305) · [AI Performance](https://www.bing.com/webmasters/help/?topicid=9f8e7d6c)

## First 30 days — make Kevin easy to verify

| When | Owner action | Evidence of completion |
| --- | --- | --- |
| Before release | Review the new summary and byline, original PDFs and career dates. The original capstone slides expose student identifiers. Arrange a redacted public copy if appropriate, keeping credit and the stable filename. Confirm the older Scoutflo start date discrepancy against records. | Reviewed public documents, correct role dates and owner approval logged. |
| Release week | Review the diff, run checks, and publish only with explicit approval. Recheck HTTPS, homepage links, article, sitemap, wrong URL returning 404, badge destinations, mobile navigation, social preview and article markup. | Record release SHA, date, live URLs, PageSpeed report and results of inspection for all six canonical pages. |
| Week 1 | Complete both owner setups. Review the returned content in URL Inspection. Resolve actual crawl or canonical errors first. | One log row per canonical page. Track submitted, discovered and indexed as separate states. |
| Week 2 | Update GitHub display name to Kevin Dsouza and add the site to the profile website field. Add a short bio on AppSec, API reviews and secure delivery. Pin a public project only if you own it. | Signed-out profile links to the canonical root. |
| Week 2 | Review LinkedIn headline, Featured and Contact sections. Use the résumé specialty alongside the exact Citi title in Experience. Link the portfolio and one research summary. Confirm the three visible GIAC links, spelling, and expiration status in Credly. | Public names, roles and URLs agree. Verify LinkedIn manually because it restricted automated access. |
| Weeks 3–4 | Record first query groups, check initial coverage and note questions from recruiters. Add a meaningful link to the research page from a relevant project README you control. | Initial exports saved privately, with links and outstanding coverage issues recorded. |

## Days 31–60 — publish evidence for one technical question

- Prioritize **How I evaluate AI code review findings** if the question matches impressions or recruiter feedback. Use a fictional example, criteria for a useful finding, how a reviewer distinguishes a false positive and what the example cannot establish. Exclude employer data and unverifiable performance numbers.
- Give the article one permanent HTML URL, a meaningful byline, genuine publication date, references, and links from About and Writing. Link back to the relevant experience. Validate metadata and sitemap parity before requesting publication. Share a concise LinkedIn explanation after approval.
- If appropriate, ask the original capstone team or university program whether an official project listing can cite the public summary. Provide the team credit. Only seek relevant editorial links that help readers find a source.
- Compare the first complete 28-day window with the next comparable window. Check whether brand searches land on Home and credential searches on About. Keep low-volume results descriptive.

## Days 61–90 — earn references and iterate

- Select a second topic from observed demand. Good candidates are a Java/Spring secure review decision log, a product team’s API threat modeling handoff, or a reporting checklist for SAST, DAST and SCA. Publish one useful worked example instead of multiple pages for nearby job titles.
- Consider an original small open-source reporting template using fabricated sample data. Document its license, scope and limitations. Make a relevant contribution to a public project before adding it to the portfolio.
- Propose a short talk or article to an appropriate OWASP chapter, security meetup, alumni group or professional directory. Link genuine speaker listings or publications only once accepted and public. Avoid paid placements, mass submissions, reciprocal schemes and invented affiliations.
- Review URLs earning links or citations. Keep those stable. If a page has impressions but few clicks, compare its title and description with the question before making one change. Log the date and wait for a comparable period.

## Measurement sheet

Use one row per engine, 28-day period, query group and landing page. Keep exports outside this public repository. Segment by device and country when there is sufficient data. Google and Bing report independently.

| Window | Engine | Query group | Landing page | Impressions | Clicks | CTR | Average position | Indexed / canonical | Referring sites | AI citations | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| First complete period | Google | Branded | / | Pending | Pending | Pending | Pending | Pending | Pending | Unavailable | Record deployment date |

Branded filters include Kevin Dsouza, Kevin D’Souza, Kevin Shaun Dsouza and punkev. Separate employer, credential, role, and research searches. Use clicks divided by impressions for CTR when impressions exist. Compare the same page, device, geography and query mix. Average position is contextual. Avoid interpreting one isolated search as a global rank.

- **No impressions** — inspect index status, selected canonical and internal discovery first. If indexed, validate demand and relevance.
- **Impressions but few clicks** — review actual query wording, competing result types and snippet accuracy. Check whether job seekers dominate the query.
- **Wrong page shown** — clarify internal links and distinct page purpose. Consolidate only real duplicates.
- **Performance** — use PageSpeed Insights and Search Console field data when available. Target 75th percentile LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1. Keep mobile and desktop separate. Record “insufficient data” if the origin is too small.
- **Authority and AI** — check referring domains and exact pages in both consoles. Log the date, engine, question, answer accuracy and linked source for a consistent manual sample such as “Which GIAC certifications does Kevin Dsouza hold?” and “What did Kevin Dsouza build at Northeastern?” A mention without a link is different from a citation. Never count a model answer as evidence of indexing.

The first success measures are correct identity, crawlable evidence and confirmed index coverage. Track changes in useful queries and recruiter conversations once there is a baseline. No traffic or rank outcome is assumed.
