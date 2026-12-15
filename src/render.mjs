import { readFileSync } from "node:fs";
import { capstone, profile, aboutCopy, careerFocus, skills, experience, education, certifications, projects, posts } from "./content.mjs";
import { renderMetadata } from "./seo.mjs";

export const escape = (value) =>
  String(value).replace(/[&<>"']/g, (character) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);

const e = escape;
const iconSources = new Map();

function icon(name, className = "") {
  const filename = name === "fingerprint" ? "scan-line" : name;
  if (!iconSources.has(filename)) {
    const location = new URL(`../assets/icons/${filename}.svg`, import.meta.url);
    iconSources.set(filename, readFileSync(location, "utf8").trim().replace(/>\s+</g, "><").replace(/\r?\n\s*/g, " "));
  }
  return iconSources.get(filename).replace("<svg", `<svg aria-hidden="true" focusable="false" class="icon ${className}"`);
}

const tags = (values) => `<ul class="tags" role="list">${values.map((value) => `<li>${e(value)}</li>`).join("")}</ul>`;
const mail = `mailto:${profile.email}`;
const navItems = [
  ["index.html", "Home"],
  ["about.html", "About"],
  ["experience.html", "Experience"],
  ["projects.html", "Projects"],
  ["blogs.html", "Writing"],
];

function link(href, label, options = {}) {
  const { className = "text-link", glyph = "", external = false, accessibleLabel = "" } = options;
  const accessibleName = accessibleLabel ? ` aria-label="${e(accessibleLabel)}"` : "";
  return `<a class="${className}" href="${e(href)}"${accessibleName}${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${glyph ? icon(glyph) : ""}${e(label)}</a>`;
}

function resumeLink(label = "Résumé", className = "button primary-button") {
  return link(profile.resume, label, { className, glyph: "download" });
}

function terminalButton(label = "Portfolio terminal") {
  return `<button type="button" class="text-link terminal-launch" data-open-terminal>${icon("terminal")} ${e(label)}</button>`;
}

function header(page, base) {
  const currentPage = page === "background.html" ? "experience.html" : page === capstone.page ? "blogs.html" : page;
  const active = page === capstone.page ? ' aria-current="location"' : ' aria-current="page"';
  const navLinks = navItems.map(([href, label]) =>
    `<a href="${href === "index.html" ? "/" : base + href}"${currentPage === href ? active : ""}>${label}</a>`).join("");
  return `<a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header">
      <div class="wrap header-inner">
        <a class="brand" href="/" aria-label="${e(profile.name)} home">
          <span class="brand-mark" aria-hidden="true">${icon("shield-check")}</span>
          <span>${e(profile.name)}</span>
        </a>
        <button class="icon-button mobile-menu" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="primary-nav">${icon("menu", "menu-open-icon")}${icon("x", "menu-close-icon")}</button>
        <nav id="primary-nav" class="primary-nav" aria-label="Primary navigation">${navLinks}<a class="mobile-contact" href="#contact">Contact</a></nav>
        ${link("#contact", "Contact", { className: "button header-contact", glyph: "mail" })}
      </div>
    </header>`;
}

function footer(base) {
  return `<footer class="site-footer" id="contact" tabindex="-1">
    <div class="wrap">
      <div class="footer-main">
        <div><p class="eyebrow">Contact</p><h2>Let’s talk application security.</h2>
          ${link(mail, profile.email, { className: "email-link", glyph: "mail" })}
        </div>
        <nav class="footer-links" aria-label="Contact and professional profiles">
          ${link(`${base}${profile.resume}`, "Résumé", { className: "text-link", glyph: "download" })}
          ${link(profile.linkedin, "LinkedIn", { external: true })}
          ${link(profile.github, "GitHub", { external: true })}
          ${terminalButton()}
        </nav>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2026 ${e(profile.name)}</span>
        <span>${icon("map-pin")} ${e(profile.location)}</span>
        ${link("#top", "Back to top")}
      </div>
    </div>
  </footer>`;
}

function terminal() {
  return `<dialog class="terminal-dialog" id="terminal-dialog" aria-labelledby="terminal-title">
    <div class="dialog-heading">
      <h2 id="terminal-title">${icon("terminal")} Portfolio terminal</h2>
      <button class="icon-button" type="button" data-close-terminal aria-label="Close terminal">${icon("x")}</button>
    </div>
    <div id="terminal-output" class="terminal-output" role="log" aria-label="Command output" aria-live="polite" tabindex="0">
      <p>${e(profile.name)} / ${e(profile.headline)}</p>
      <p class="muted">Type help for available commands.</p>
    </div>
    <form id="terminal-form" method="dialog" autocomplete="off">
      <label for="terminal-input" class="terminal-prompt"><span aria-hidden="true">guest $</span><span class="sr-only">Portfolio terminal command</span></label>
      <input id="terminal-input" name="command" spellcheck="false" autocomplete="off" autocapitalize="off" maxlength="200">
      <button class="icon-button" type="submit" aria-label="Run command">${icon("chevron-right")}</button>
    </form>
  </dialog>`;
}

export function layout(page, content) {
  const base = page === "404.html" ? "/" : "";
  return `<!doctype html>
<html lang="en" id="top">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'">
  <meta name="theme-color" content="#0c1117">
  <meta name="color-scheme" content="dark">
  <link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="${base}assets/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${base}assets/css/site.css">${["experience.html", "background.html"].includes(page) ? '\n  <link rel="stylesheet" href="assets/css/career.css">' : ""}
  <link rel="preload" href="${base}assets/fonts/ibm-plex-mono-latin.woff2" as="font" type="font/woff2" crossorigin>
  <script src="${base}assets/js/app.js" defer></script>
  ${renderMetadata(page)}
</head>
<body data-page="${page}">
  ${header(page, base)}
  <main id="main" tabindex="-1">${content}</main>
  ${footer(base)}
  ${terminal()}
</body>
</html>
`;
}

function sectionHeading(label, title, action = "") {
  return `<div class="section-heading"><div><p class="eyebrow">${e(label)}</p><h2>${e(title)}</h2></div>${action}</div>`;
}

function pageIntro(label, title, text, action = "") {
  return `<section class="page-intro wrap">
    <div><p class="eyebrow">${e(label)}</p><h1>${e(title)}</h1><p class="page-description">${e(text)}</p></div>
    ${action ? `<div class="page-action">${action}</div>` : ""}
  </section>`;
}

const assessmentSteps = [
  {
    id: "model", label: "Model", glyph: "layers", title: "Map the trust boundaries",
    text: "Trace how data and permissions move through the system. Use threat modeling to locate the assumptions that need testing.",
    focus: ["Architecture", "Data flow", "Identity"],
  },
  {
    id: "assess", label: "Assess", glyph: "scan-line", title: "Validate the security risk",
    text: "Pair secure code review with manual application and API testing to establish which findings warrant action.",
    focus: ["Code review", "Penetration testing", "API security"],
  },
  {
    id: "remediate", label: "Remediate", glyph: "shield-check", title: "Verify the fix",
    text: "Prioritize findings with engineering teams, validate fixes, and automate repeatable security checks.",
    focus: ["Remediation", "Retesting", "DevSecOps"],
  },
];

function architecture() {
  const controls = assessmentSteps.map((step) => `
    <a class="workflow-node" id="step-${step.id}" href="#workflow-${step.id}" data-architecture-tab>
      ${icon(step.glyph)}<span>${e(step.label)}</span>
    </a>`).join("");
  const panels = assessmentSteps.map((step) => `
    <div class="workflow-panel" id="workflow-${step.id}" data-architecture-panel>
      <h3>${e(step.title)}</h3><p>${e(step.text)}</p>${tags(step.focus)}
    </div>`).join("");
  return `<figure class="workflow" data-architecture>
    <figcaption class="workflow-heading">
      <span class="workflow-mark">${icon("workflow")}</span>
      <div><h2>Application security workflow</h2><p>Secure software development lifecycle</p></div>
    </figcaption>
    <div class="workflow-map">
      <div class="workflow-boundary"><span>Assessment scope</span><span>Web · API · Services</span></div>
      <nav class="workflow-nodes" data-architecture-tabs aria-label="Application security workflow stages">${controls}</nav>
      <span class="workflow-result">${icon("check")} Verified remediation</span>
    </div>
    <div class="workflow-panels">${panels}</div>
  </figure>`;
}

const engineeringProjects = () => projects.filter((project) => !project.earlier && project.category !== "Research");
const researchReports = () => projects.filter((project) => project.report);

function projectArt(project, report = false) {
  return `<div class="project-art ${e(project.theme)}${report ? " report-art" : ""}" aria-hidden="true">
    <span class="art-lines"></span><span class="art-mark">${icon(project.icon)}</span>
    <span class="art-caption">${e(report ? "Technical report" : project.subtitle)}</span>
  </div>`;
}

function featuredProject(project) {
  return `<article class="featured-card card ${e(project.theme)}">
    ${projectArt(project)}
    <div class="card-content"><p class="eyebrow">${e(project.context)}</p>
      <h3><a href="projects.html#${project.id}">${e(project.name)}</a></h3>
      <p>${e(project.description)}</p>${tags(project.tags.slice(0, 3))}
    </div>
  </article>`;
}

function reportLink(project) {
  const label = `${project.reportLabel} (PDF)`;
  return link(`assets/files/${project.report}`, label, {
    glyph: "file-text",
    className: "text-link report-link",
    accessibleLabel: `${label} — ${project.reportTitle}`,
  });
}

function capstoneLink(project) {
  return project === capstone.project ? link(capstone.page, "How we combined three scanner reports") : "";
}

function reportCard(project, showBibliography = false) {
  return `<article class="report-card card ${e(project.theme)}">
    ${projectArt(project, true)}
    <div class="card-content"><p class="eyebrow">${e(project.context)}</p>
      <h3>${e(showBibliography ? project.reportTitle : project.name)}</h3><p>${e(project.description)}</p>
      ${showBibliography ? `<p class="report-byline">${e(project.reportAuthors.join(", "))}</p>` : ""}
      <div class="inline-links">
        ${reportLink(project)}
        ${link(`projects.html#${project.id}`, "Case study", { accessibleLabel: `Case study for ${project.name}` })}
        ${capstoneLink(project)}
      </div>
    </div>
  </article>`;
}

function credentialCodes() {
  return certifications.filter((credential) => !credential.expired).map((credential) =>
    credential.url ? link(credential.url, credential.code, { external: true, accessibleLabel: `${credential.code} — verify ${credential.name} on Credly` }) : `<span>${e(credential.code)}</span>`).join("");
}

export function home() {
  return `<section class="home-hero wrap">
    <div class="hero-copy">
      <p class="eyebrow hero-eyebrow">${e(profile.headline)}</p>
      <h1>${e(profile.name)}<span class="hero-period" aria-hidden="true">.</span></h1>
      <p class="hero-summary">${e(profile.summary)}</p>
      <div class="hero-actions">${resumeLink()}${link("projects.html", "View projects", { className: "button secondary-button" })}</div>
      <div class="hero-socials">${link(profile.linkedin, "LinkedIn", { external: true })}
        ${link(profile.github, "GitHub", { external: true })}${link(mail, "Email", { glyph: "mail" })}${terminalButton("Terminal")}</div>
    </div>
    ${architecture()}
  </section>
  <section class="credibility wrap" aria-label="Career and certifications">
    <div class="credential-cell">
      <span class="credential-icon">${icon("shield-check")}</span>
      <div><p class="eyebrow">Current role</p><p class="credential-title">Vice President, Citibank</p><p class="credential-caption">Information Tech Lead Analyst · Application security</p></div>
      ${link("experience.html#citi", "Citi experience", { className: "text-link credential-link" })}
    </div>
    <div class="credential-cell">
      <span class="credential-icon">${icon("award")}</span>
      <div><p class="eyebrow">GIAC certifications</p><div class="credential-title credential-codes">${credentialCodes()}</div><p class="credential-caption">AI platform security · Web application defense</p></div>
      ${link("about.html#certifications", "All credentials", { className: "text-link credential-link" })}
    </div>
  </section>
  <section class="section wrap">
    ${sectionHeading("Selected work", "Security engineering projects", link("projects.html", "All projects", { className: "button secondary-button" }))}
    <div class="featured-grid">${engineeringProjects().slice(0, 3).map(featuredProject).join("")}</div>
  </section>
  <section class="section research-band"><div class="wrap">
    ${sectionHeading("Research & writing", "Technical reports", link("blogs.html", "Writing and research", { className: "text-link section-link" }))}
    <div class="report-grid">${researchReports().map((project) => reportCard(project)).join("")}</div>
  </div></section>`;
}

function certificationCard(credential) {
  return `<article${credential.url ? ` id="${e(credential.code.toLowerCase())}"` : ""} class="card certification${credential.expired ? " expired" : ""}">
    <div class="cert-top"><span class="credential-icon">${icon("award")}</span><span class="cert-code">${e(credential.code)}</span></div>
    <div><h3>${e(credential.name)}</h3><p>Issued ${e(credential.date)}${credential.expired ? " · Expired" : ""}</p></div>
    ${credential.url ? link(credential.url, `Verify ${credential.code} on Credly`, { external: true, glyph: "external-link" }) : ""}
  </article>`;
}

export function about() {
  return `${pageIntro("About Kevin Dsouza", "Application security, from design to delivery.",
    "My work connects enterprise application assessments, security architecture, and secure software delivery.",
    resumeLink("View résumé", "button secondary-button"))}
  <section class="wrap about-layout" aria-label="Professional background">
    <div class="about-narrative">${aboutCopy.map((paragraph) => `<p>${e(paragraph)}</p>`).join("")}</div>
    <aside class="card about-focus">
      <span class="credential-icon">${icon("layers")}</span><h2>Engineering focus</h2>
      ${tags(profile.focus)}<p>${e(careerFocus)}</p><div class="inline-links">${link("#skills", "Explore security skills")}${link("experience.html#citi", "Application security at Citi")}</div>
    </aside>
  </section>
  <section id="skills" class="section wrap">
    ${sectionHeading("Security domains", "Skills across the secure SDLC")}
    <div class="skills-grid">${skills.map((skill) => `<article class="card skill-group">
      <span class="credential-icon">${icon(skill.icon)}</span><h3>${e(skill.title)}</h3>
      <p>${e(skill.description)}</p>${tags(skill.items)}
    </article>`).join("")}</div>
  </section>
  <section id="certifications" class="section research-band"><div class="wrap">
    ${sectionHeading("Professional credentials", "GIAC certifications & past credentials")}
    <div class="certification-list">${certifications.map(certificationCard).join("")}</div>
  </div></section>
  <section class="section wrap">
    ${sectionHeading("Education", "Cybersecurity and engineering")}
    <div class="education-grid">${education.map((item) => `<article class="card education-item">
      <span class="credential-icon">${icon("graduation-cap")}</span>
      <div><p class="eyebrow">${e(item.date)}</p><h3>${e(item.degree)}</h3>
      <p>${e(item.school)} · ${e(item.detail)}</p><p class="meta">${e(item.place)}</p></div>
    </article>`).join("")}</div>
    <p class="community-note">At Northeastern, I also officiated intramural cricket, soccer, volleyball, and badminton from April to December 2022.</p>
  </section>`;
}

function contributionList(items) {
  return `<ul class="contribution-list" role="list">${items.map((item) => `<li>${icon("check")}<span>${e(item)}</span></li>`).join("")}</ul>`;
}

function roleBody(role) {
  const sections = role.positions ?? role.areas;
  if (!sections) return contributionList(role.highlights);
  return `<div class="role-positions">${sections.map((item) => `<section class="role-position">
    <div class="role-position-heading"><h3>${e(item.title)}</h3>${item.date ? `<p>${e(item.date)}</p>` : ""}</div>
    ${contributionList(item.highlights)}
  </section>`).join("")}</div>`;
}

function relatedProjects(role) {
  const ids = role.projects ?? (role.project ? [role.project] : []);
  if (!ids.length) return "";
  const related = projects.filter((project) => ids.includes(project.id));
  return `<div class="role-links"><h3>Related projects</h3><div class="inline-links">${related.map((project) =>
    link(`projects.html#${project.id}`, project.name)).join("")}</div></div>`;
}

function rolePanel(role) {
  return `<article id="panel-${role.id}" class="role-panel card" data-role-panel>
    <span class="role-anchor" id="${role.id}" aria-hidden="true"></span>
    <header class="role-header">
      <div class="role-topline"><p class="eyebrow">${e(role.company)}</p>${role.current ? '<span class="current-badge">Current role</span>' : ""}</div>
      <h2>${e(role.role)}</h2><p class="role-level">${e(role.level)}</p>
      <ul class="role-metadata" role="list"><li>${e(role.date)}</li><li>${icon("map-pin")}${e(role.location)}</li><li>${e(role.type)}</li></ul>
    </header>
    <p class="role-intro">${e(role.intro)}</p>${role.note ? `<p class="role-note">${e(role.note)}</p>` : ""}
    ${roleBody(role)}${tags(role.tags)}${relatedProjects(role)}
  </article>`;
}

export function career() {
  return `${pageIntro("Experience", "Enterprise application security experience.",
    "From hands-on security assessments and product testing to leading secure SDLC adoption and vulnerability governance at Citibank.",
    resumeLink("View résumé", "button secondary-button"))}
  <section class="wrap career-section" aria-label="Career timeline">
    <div class="career-selector">
      <p class="eyebrow career-label">Career timeline</p>
      <nav class="role-tabs" aria-label="Career roles">${experience.map((role) => `
        <a id="tab-${role.id}" class="role-tab" href="#panel-${role.id}" data-role="${role.id}">
          <span class="timeline-node" aria-hidden="true"></span>
          <span class="role-tab-copy"><small>${e(role.date)}</small><strong>${e(role.short)}</strong><span>${e(role.id === "citi" ? "Vice President and Assistant Vice President" : role.role)}</span></span>
          ${icon("chevron-right")}
        </a>`).join("")}
      </nav>
    </div>
    <div class="career-detail">
      ${experience.map(rolePanel).join("")}
      <div class="career-pagination">
        <button type="button" class="icon-button" data-role-prev aria-label="Previous role">${icon("arrow-left")}</button>
        <span id="role-position" class="mono" aria-live="polite">1 / ${experience.length}</span>
        <button type="button" class="icon-button" data-role-next aria-label="Next role">${icon("arrow-right")}</button>
      </div>
    </div>
  </section>
  <div class="wrap career-footnote">${link("about.html#skills", "Explore application security skills")} ${link("about.html#certifications", "View certifications")}</div>`;
}

function projectCard(project) {
  return `<article class="project-card card ${e(project.theme)}" id="${project.id}">
    ${projectArt(project)}
    <div class="card-content"><p class="eyebrow">${e(project.context)}</p>
      <h3>${e(project.name)}</h3><p>${e(project.description)}</p>${tags(project.tags)}
      <details class="project-details">
        <summary>Case study ${icon("chevron-down")}</summary>
        <dl class="project-detail-body">
          <div><dt>Problem</dt><dd>${e(project.problem)}</dd></div>
          <div><dt>Technical approach</dt><dd>${e(project.approach)}</dd></div>
          <div><dt>Security impact</dt><dd>${e(project.impact)}</dd></div>
        </dl>
      </details>
      ${project.availability ? `<p class="availability">${icon("lock-keyhole")} ${e(project.availability)}</p>` : ""}
      ${project.report ? `<div class="inline-links">${reportLink(project)}${capstoneLink(project)}</div>` : ""}
    </div>
  </article>`;
}

export function projectPage() {
  const research = projects.filter((project) => project.category === "Research");
  return `${pageIntro("Project portfolio", "Security automation & DevSecOps projects.",
    "How I used GitHub for secure code review and Jenkins for release checks, with research on application, network, and wireless security.",
    link(profile.github, "GitHub profile", { className: "button secondary-button", external: true }))}
  <nav class="wrap jump-nav" aria-label="Project sections">
    ${link("#engineering", "Security engineering")}${link("#research", "Research")}${link("#earlier-work", "Earlier work")}
  </nav>
  <section class="section wrap projects-section" id="engineering">
    ${sectionHeading("Case studies", "Security engineering")}
    <div class="projects-grid">${engineeringProjects().map(projectCard).join("")}</div>
  </section>
  <section class="section research-band" id="research"><div class="wrap">
    ${sectionHeading("Academic work", "Network and wireless security research")}
    <div class="projects-grid">${research.map(projectCard).join("")}</div>
  </div></section>
  <section class="section wrap projects-section" id="earlier-work">
    ${sectionHeading("Software development", "Earlier work")}
    <div class="projects-grid">${projects.filter((project) => project.earlier).map(projectCard).join("")}</div>
  </section>`;
}

export function blogPage() {
  const writing = posts.map((post) => `<article class="card blog-entry">
    <p class="eyebrow">${e(post.category)}</p><h3>${e(post.title)}</h3><p>${e(post.description)}</p>
  </article>`);
  return `${pageIntro("Writing", "Cybersecurity research & writing.",
    "Three reports I co-authored on security scanning, network monitoring, and wireless security. Each includes the original paper or presentation and a project summary.")}
  <section class="section wrap writing-section">
    ${sectionHeading("Research library", "Original technical reports", link("projects.html#research", "Research case studies"))}
    <div class="report-grid">${researchReports().map((project) => reportCard(project, true)).join("")}</div>
  </section>
  <section class="wrap journal-section">
    <div class="card journal-note"><span class="credential-icon">${icon("book-open")}</span>
      <div><h2>${e(capstone.title)}</h2><p>${e(capstone.summary)}</p>
        ${link(capstone.page, "Read the Northeastern capstone summary")}</div>
    </div>
    ${writing.join("")}
  </section>`;
}

export function scannerResearch() {
  const project = capstone.project;
  return `<article class="research-article">
    <nav class="wrap inline-links" aria-label="Breadcrumb">
      ${link("/", "Home")} ${link("blogs.html", "Writing")} <span aria-current="page">Security scanner reporting</span>
    </nav>
    ${pageIntro("Northeastern University · Capstone", capstone.title, capstone.summary)}
    <div class="wrap article-body">
      <div class="article-credit">
        <p class="meta">${link("/", profile.name)} · Volunteer capstone, Sep–Dec 2022</p>
        ${reportLink(project)}
      </div>
      ${capstone.sections.map(({ heading, paragraphs }) => `<section>
        <h2>${e(heading)}</h2>${paragraphs.map(text => `<p>${e(text)}</p>`).join("")}
      </section>`).join("")}
      <section class="card card-content">
        <h2>Original capstone presentation</h2>
        <p>${e(project.reportTitle)} · ${e(project.reportAuthors.join(", "))}</p>
        <p>See slides 2–5 for the requirements and reporting workflow, and slide 10 for the proposed next steps.</p>
        <div class="inline-links">${reportLink(project)}${link("projects.html#scanner", "Scanner project details")}${link("experience.html#neu-research", "My capstone role")}</div>
      </section>
    </div>
  </article>`;
}

export function notFound() {
  return `<section class="wrap not-found">
    <p class="eyebrow">404 · Page not found</p><h1>This page is unavailable.</h1>
    <p>Browse the portfolio or find a security project.</p>
    <div class="inline-links">${link("/", "Portfolio home", { className: "button primary-button" })}
      ${link("/projects.html", "Browse projects", { className: "button secondary-button" })}</div>
  </section>`;
}
