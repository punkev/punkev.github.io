import { mkdir, writeFile, cp } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import {
  layout,
  home,
  about,
  career,
  projectPage,
  blogPage,
  scannerResearch,
  notFound,
} from "../src/render.mjs";
import { capstone } from "../src/content.mjs";
import { robotsTxt, sitemapUrls } from "../src/seo.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const pages = [
  ["index.html", home],
  ["about.html", about],
  ["experience.html", career],
  ["background.html", career],
  ["projects.html", projectPage],
  ["blogs.html", blogPage],
  [capstone.page, scannerResearch],
  ["404.html", notFound],
];
const dist = path.join(root, "dist");
const urls = sitemapUrls()
  .map((url) => `  <url>\n    <loc>${url}</loc>\n  </url>`)
  .join("\n");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

await mkdir(dist, { recursive: true });
// Root HTML remains ready for the existing GitHub Pages branch build.
for (const [filename, contents] of [
  ...pages.map(([filename, render]) => [
    filename,
    layout(filename, render()).replace(/^[ \t]+$/gm, ""),
  ]),
  ["sitemap.xml", sitemap],
  ["robots.txt", robotsTxt],
]) {
  await Promise.all([
    writeFile(path.join(root, filename), contents),
    writeFile(path.join(dist, filename), contents),
  ]);
}
await cp(path.join(root, "assets"), path.join(dist, "assets"), { recursive: true });
await writeFile(path.join(dist, ".nojekyll"), "");
console.log(`Built ${pages.length} pages and local assets. Output: dist/`);

await cp(path.join(root, "google6a3f517e961ec9d9.html"), path.join(dist, "google6a3f517e961ec9d9.html"));
