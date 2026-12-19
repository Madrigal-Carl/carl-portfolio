/**
 * Builds the resume PDF from the portfolio data, so the site stays the single source of truth.
 *   node scripts/resume.mts <out.pdf> [photo.jpg]
 * Prints with Microsoft Edge (headless); set BROWSER to use another Chromium browser.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { education, experience, profile, siteUrl, techStack } from "../src/lib/site.ts";
import { getProject } from "../src/lib/projects.ts";

const resumeProjects = ["regray", "opapjobs", "shape"];

const [out, photo] = process.argv.slice(2);
if (!out) throw new Error("Usage: node scripts/resume.mts <out.pdf> [photo.jpg]");

const esc = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const font = (file: string) => pathToFileURL(resolve("scripts/fonts", file)).href;
const bullets = (items: string[]) => `<ul>${items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`;

const projects = resumeProjects.map((slug) => {
  const project = getProject(slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
});

const contact = [profile.email, profile.phone, siteUrl + "/"];

const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${esc(profile.fullName)} — Resume</title>
<style>
  /* The original resume's look: Poppins name, Proxima Nova body (Figtree is the free stand-in). */
  @font-face { font-family: Poppins; src: url(${font("poppins-700.woff2")}) format("woff2"); font-weight: 700; }
  @font-face { font-family: Figtree; src: url(${font("figtree-wght.woff2")}) format("woff2"); font-weight: 300 900; }
  @page { size: A4; margin: 9mm 13mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font: 9.6pt/1.35 Figtree, sans-serif; color: #222; }
  h1 { font: 700 30pt/1.1 Poppins, sans-serif; color: #111; text-transform: uppercase; letter-spacing: -0.01em; }
  .contact { font-size: 9.2pt; color: #333; }
  .centered { text-align: center; }
  .top { display: flex; gap: 22px; align-items: flex-start; }
  .top > div { flex: 1; min-width: 0; }
  .photo { width: 136px; height: 136px; object-fit: cover; border: 1.5px solid #111; flex: none; }
  h2 { font-size: 11.2pt; font-weight: 800; color: #111; text-transform: uppercase;
       border-bottom: 1px solid #111; padding-bottom: 1px; margin: 10px 0 5px; break-after: avoid; }
  .row { display: flex; justify-content: space-between; gap: 16px; }
  .entry { margin-bottom: 5px; break-inside: avoid; }
  b, .title { font-weight: 700; color: #111; }
  .right { text-align: right; white-space: nowrap; }
  ul { margin: 1px 0 0 17px; }
  li { margin: 0.5px 0; }
  .skills p { margin: 0.5px 0; }
</style></head><body>
${(() => {
  const name = `<h1>${esc(profile.fullName)}</h1><p class="contact">${contact.map(esc).join(" | ")}</p>`;
  const summary = `<h2>Professional summary</h2><p>${esc(profile.summary)}</p>`;
  return photo
    ? `<div class="top"><div>${name}${summary}</div><img class="photo" src="${pathToFileURL(resolve(photo)).href}" alt=""></div>`
    : `<div class="centered">${name}</div>${summary}`;
})()}

<h2>Technical skills</h2>
<div class="skills">
  ${techStack.map((group) => `<p><b>${esc(group.title)}:</b> ${group.items.map((item) => esc(item.name)).join(", ")}</p>`).join("")}
</div>

<h2>Experience</h2>
${experience
  .map(
    (job) => `<div class="entry">
  <div class="row"><span class="title">${esc(job.role)}</span><span class="right title">${esc(job.period)}</span></div>
  <div class="row"><span>${esc(job.company)}</span><span class="right">${esc(job.place)}</span></div>
  ${bullets(job.points)}
</div>`,
  )
  .join("")}

<h2>Projects</h2>
${projects
  .map(
    (project) => `<div class="entry">
  <div><span class="title">${esc(project.name)} – ${esc(project.category)}</span>${project.liveUrl ? ` | ${esc(project.liveUrl)}` : ""}</div>
  <div>${esc((project.featured?.stack ?? project.stack).join(", "))}</div>
  ${bullets(project.solution.items.slice(0, 3).map((item) => `${item.title}: ${item.description}`))}
</div>`,
  )
  .join("")}

<h2>Education</h2>
${education
  .slice(0, 1) // the degree only: high school stays on the site
  .map(
    (item) => `<div class="entry">
  <div class="row"><span class="title">${esc(item.title)}</span><span class="right title">${esc(item.period)}</span></div>
  <div>${esc(item.school)} | ${esc(item.honor)}</div>
</div>`,
  )
  .join("")}
</body></html>`;

const htmlFile = join(tmpdir(), `resume-${process.pid}.html`);
writeFileSync(htmlFile, html);

const browser = process.env.BROWSER ?? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
execFileSync(browser, [
  "--headless",
  "--disable-gpu",
  "--no-pdf-header-footer",
  `--print-to-pdf=${resolve(out)}`,
  pathToFileURL(htmlFile).href,
], { stdio: "ignore" });

// Recruiters expect one page: fail loudly if the content has grown past it.
const pages = readFileSync(out, "latin1").match(/\/Type\s*\/Page[^s]/g)?.length ?? 0;
if (pages !== 1) throw new Error(`${out} has ${pages} pages; trim the resume content to fit one page.`);
console.log(`Wrote ${out} (1 page)`);
