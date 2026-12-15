import { capstone, certifications, education, experience, profile, projects } from "./content.mjs";

const siteUrl = "https://punkev.github.io/";
const siteName = profile.name;
const personRef = { "@id": siteUrl + "#kevin-dsouza" };
const website = {
  "@type": "WebSite", "@id": siteUrl + "#website", url: siteUrl,
  name: siteName, inLanguage: "en", publisher: personRef,
};

// Only public meta tag values from the verified property owner belong here.
export const verification = { google: "", bing: "" };

const image = {
  url: new URL("assets/images/social-preview.png", siteUrl).href,
  width: 1200,
  height: 630,
  alt: "Kevin Dsouza, Application Security Engineer. A diagram connects design, review, and verification.",
};

const pages = {
  "index.html": {
    title: `${profile.name} | ${profile.headline}`,
    description: "Kevin Dsouza is a senior application security engineer and Citibank VP in South Florida. Explore his API security work, GIAC credentials, and research.",
    type: "ProfilePage",
  },
  "about.html": {
    title: "Kevin Dsouza | Cybersecurity Skills & GIAC Certifications",
    label: "About",
    description: "Verify Kevin Dsouza’s GAIPS, GWEB, and GWAPT credentials and explore his product security, threat modeling, DevSecOps, and LLM security experience.",
    type: "AboutPage",
  },
  "experience.html": {
    title: "Application Security at Citi & NetBrain | Kevin Dsouza",
    label: "Experience",
    description: "From NetBrain to Citibank VP, Kevin Dsouza’s work spans secure code review, API penetration testing, threat modeling, and AI security evaluation.",
  },
  "projects.html": {
    title: "Security Automation & DevSecOps Projects | Kevin Dsouza",
    label: "Projects & research",
    type: "CollectionPage",
    description: "Explore SAGE, Jenkins pipelines for SAST, DAST, and SCA, and Kevin Dsouza’s security engineering case studies across Citi, NetBrain, and Northeastern.",
  },
  "blogs.html": {
    title: "Cybersecurity Research & Technical Reports | Kevin Dsouza",
    label: "Writing",
    type: "CollectionPage",
    description: "Read three reports co-authored by Kevin Dsouza on open-source security scanning, TCP traffic analysis, and IEEE 802.11 wireless security.",
  },
  [capstone.page]: {
    title: "Security Scanner Reporting with Jenkins | Kevin Dsouza",
    label: "Security scanner reporting",
    description: capstone.summary,
  },
  "background.html": {
    title: "Application Security Career | Kevin Dsouza",
    description: "Explore Kevin Dsouza’s career across Citibank, NetBrain, cybersecurity research, teaching, and software engineering.",
    canonicalPage: "experience.html",
  },
  "404.html": {
    title: "Page Not Found | Kevin Dsouza",
    description: "Find your way back to Kevin Dsouza’s application security experience, projects, writing, and contact information.",
    noIndex: true,
  },
};

function pageUrl(page) {
  return new URL(page === "index.html" ? "" : page, siteUrl).href;
}

function pageMetadata(page) {
  if (!Object.hasOwn(pages, page)) throw new Error(`Missing metadata for ${page}`);
  const entry = pages[page];
  return { ...entry, url: pageUrl(entry.canonicalPage ?? page) };
}

export function sitemapUrls() {
  return Object.keys(pages)
    .map(pageMetadata)
    .filter(({ noIndex, canonicalPage }) => !noIndex && !canonicalPage)
    .map(({ url }) => url);
}

export const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${new URL("sitemap.xml", siteUrl)}\n`;

function person(includeEducation) {
  const current = experience.find(({ current }) => current);
  const credentials = certifications.filter(c => !c.expired && c.url).map(c => ({
    "@type": "EducationalOccupationalCredential",
    "@id": c.url,
    url: c.url,
    name: c.name,
    alternateName: c.code,
    credentialCategory: "Certification",
    recognizedBy: { "@type": "Organization", name: "GIAC" },
  }));
  if (includeEducation) {
    for (const item of education) {
      credentials.push({
        "@type": "EducationalOccupationalCredential", name: item.degree,
        credentialCategory: "Degree",
        provider: { "@type": "CollegeOrUniversity", name: item.school },
      });
    }
  }
  return {
    "@type": "Person",
    ...personRef,
    name: profile.name,
    alternateName: [profile.publicationName, new URL(profile.github).pathname.slice(1)],
    url: siteUrl,
    jobTitle: current.positions[0].title,
    description: profile.headline,
    worksFor: { "@type": "Organization", name: current.company },
    sameAs: [profile.linkedin, profile.github],
    knowsAbout: ["Application security", "Product security", "Threat modeling", "Penetration testing", "DevSecOps", ...profile.focus],
    hasCredential: credentials,
    ...(includeEducation ? {
      alumniOf: education.map(item => ({ "@type": "CollegeOrUniversity", name: item.school })),
    } : {}),
  };
}

function structuredData(page, { url, title, description, label, type }) {
  const webPage = {
    "@type": type ?? "WebPage", "@id": url + "#webpage", url, name: title,
    description, inLanguage: "en", isPartOf: { "@id": website["@id"] },
  };
  const graph = [webPage, website];
  if (page === "index.html" || page === "about.html") {
    webPage.mainEntity = personRef;
    graph.push(person(page === "about.html"));
  } else {
    graph.push({ "@type": "Person", ...personRef, name: profile.name, url: siteUrl });
    webPage.author = personRef;
  }
  if (label) {
    const crumbs = [["Home", siteUrl]];
    if (page === capstone.page) crumbs.push(["Writing", pageUrl("blogs.html")]);
    crumbs.push([label, url]);
    webPage.breadcrumb = { "@id": url + "#breadcrumbs" };
    graph.push({
      "@type": "BreadcrumbList", ...webPage.breadcrumb,
      itemListElement: crumbs.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
    });
  }
  if (page === "blogs.html") {
    const reports = researchDocuments();
    webPage.hasPart = reports.map(({ "@id": id }) => ({ "@id": id }));
    webPage.hasPart.push({ "@id": pageUrl(capstone.page) + "#article" });
    graph.push(...reports);
  }
  if (page === "projects.html") {
    webPage.mainEntity = {
      "@type": "ItemList",
      itemListElement: projects.map((item, i) => ({
        "@type": "ListItem", position: i + 1, name: item.name, url: url + "#" + item.id,
      })),
    };
  }
  if (page === capstone.page) {
    webPage.mainEntity = { "@id": url + "#article" };
    const source = researchDocuments().find(report => report.headline === capstone.project.reportTitle);
    graph.push({
      "@type": "Article", ...webPage.mainEntity, url, headline: capstone.title,
      description, inLanguage: "en", mainEntityOfPage: { "@id": webPage["@id"] },
      author: { "@type": "Person", ...personRef, name: profile.name, url: siteUrl },
      isBasedOn: source, articleSection: "Security research",
    });
  }
  return graph;
}

function researchDocuments() {
  return projects.filter((project) => project.report).map((project) => {
    const url = new URL(`assets/files/${project.report}`, siteUrl).href;
    return {
      "@type": "Report",
      "@id": url,
      url,
      headline: project.reportTitle,
      description: project.description,
      inLanguage: "en",
      encodingFormat: "application/pdf",
      author: project.reportAuthors.map((name) => ({
        "@type": "Person",
        name,
        ...([profile.name, profile.publicationName].includes(name) ? personRef : {}),
      })),
    };
  });
}

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
})[character]);

export function renderMetadata(page) {
  const metadata = pageMetadata(page);
  const { canonicalPage, noIndex, title, description, url } = metadata;
  const social = canonicalPage ? pageMetadata(canonicalPage) : metadata;
  const named = (name, content) => `<meta name="${name}" content="${escapeHtml(content)}">`;
  const og = (name, content) => `<meta property="og:${name}" content="${escapeHtml(content)}">`;
  const graph = noIndex || canonicalPage ? [] : structuredData(page, metadata);

  return [
    `<title>${escapeHtml(title)}</title>`,
    named("description", description),
    page === "index.html" && verification.google && named("google-site-verification", verification.google),
    page === "index.html" && verification.bing && named("msvalidate.01", verification.bing),
    noIndex ? named("robots", "noindex") : `<link rel="canonical" href="${escapeHtml(url)}">`,
    og("site_name", siteName),
    og("locale", "en_US"),
    og("type", page === capstone.page ? "article" : "website"),
    og("title", social.title),
    og("description", social.description),
    og("url", url),
    og("image", image.url),
    og("image:type", "image/png"),
    og("image:width", image.width),
    og("image:height", image.height),
    og("image:alt", image.alt),
    named("twitter:card", "summary_large_image"),
    named("twitter:title", social.title),
    named("twitter:description", social.description),
    named("twitter:image", image.url),
    named("twitter:image:alt", image.alt),
    graph.length ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>` : "",
  ].filter(Boolean).join("\n");
}
