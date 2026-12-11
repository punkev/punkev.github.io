import { experience, profile, projects } from "./content.mjs";

const siteUrl = "https://punkev.github.io/";
const siteName = "Kevin Dsouza | Security Portfolio";
const personId = `${siteUrl}#kevin-dsouza`;
const websiteId = `${siteUrl}#website`;
const image = {
  url: new URL("assets/images/social-preview.png", siteUrl).href,
  width: 1200,
  height: 630,
  alt: "Kevin Dsouza, Application Security Engineer. A diagram connects design, review, and verification.",
};

const pages = {
  "index.html": {
    title: "Kevin Dsouza | Application Security Engineer",
    description: "Kevin Dsouza is a Citibank VP working in enterprise application security, secure code review, API security, and security automation. Explore his work and research.",
  },
  "about.html": {
    title: "Kevin Dsouza | Cybersecurity Skills & GIAC Certifications",
    label: "About",
    description: "Explore Kevin Dsouza’s cybersecurity expertise across application and product security, threat modeling, penetration testing, DevSecOps, and GIAC credentials.",
  },
  "experience.html": {
    title: "Application Security Experience | Kevin Dsouza",
    label: "Experience",
    description: "Follow Kevin Dsouza’s application security career, including Citibank VP and AVP roles in secure SDLC, vulnerability management, and AI security evaluation.",
  },
  "projects.html": {
    title: "Security Engineering Projects & Research | Kevin Dsouza",
    label: "Projects & research",
    type: "CollectionPage",
    description: "Review Kevin Dsouza’s work in security automation, SAST and SCA pipelines, open-source security scanning, and network and wireless security research.",
  },
  "blogs.html": {
    title: "Application Security Writing & Reports | Kevin Dsouza",
    label: "Writing",
    type: "CollectionPage",
    description: "Read Kevin Dsouza’s technical reports on open-source vulnerability discovery, network monitoring, and wireless security controls.",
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

function structuredData(page, metadata) {
  const { url, title, description, label, type } = metadata;
  const webPage = {
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
  };

  if (page === "index.html") {
    const currentRole = experience.find(({ current }) => current);
    return [
      { "@type": "ProfilePage", ...webPage, mainEntity: { "@id": personId } },
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        url,
        jobTitle: currentRole.positions[0].title,
        worksFor: { "@type": "Organization", name: currentRole.company },
        sameAs: [profile.linkedin, profile.github],
        knowsAbout: ["Application security", "Secure code review", "API security", "Threat modeling", "Security automation"],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: siteName,
        url,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
    ];
  }

  const breadcrumbId = `${url}#breadcrumbs`;
  const documents = page === "blogs.html" ? researchDocuments() : [];
  return [
    {
      "@type": type ?? "WebPage",
      ...webPage,
      breadcrumb: { "@id": breadcrumbId },
      ...(documents.length ? { hasPart: documents.map(({ "@id": id }) => ({ "@id": id })) } : {}),
    },
    {
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: label, item: url },
      ],
    },
    ...documents,
  ];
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
        ...(name === profile.name ? { "@id": personId } : {}),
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
    noIndex ? named("robots", "noindex") : `<link rel="canonical" href="${escapeHtml(url)}">`,
    og("site_name", siteName),
    og("locale", "en_US"),
    og("type", "website"),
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
