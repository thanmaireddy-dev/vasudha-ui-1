// Lighthouse audit of every page, mobile and desktop.
// Usage: npm run build && npm start   (in another terminal)
//        npm run audit                 (BASE_URL defaults to http://localhost:3000)
// Writes HTML reports to docs/lighthouse/reports/, a screenshot of each report's score header to
// docs/lighthouse/<page>-<form>.png and a score table to docs/lighthouse/summary.md.

import fs from "node:fs/promises";
import path from "node:path";
import lighthouse from "lighthouse";
import desktopConfig from "lighthouse/core/config/desktop-config.js";
import * as chromeLauncher from "chrome-launcher";
import puppeteer from "puppeteer-core";

const BASE = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const OUT = path.resolve("docs/lighthouse");
const REPORTS = path.join(OUT, "reports");

export const pages = [
  ["home", "/"],
  ["about", "/about"],
  ["rooms", "/rooms"],
  ["room-details", "/rooms/suite"],
  ["sneak-peek", "/sneak-peek"],
  ["offers", "/offers"],
  ["location", "/location"],
  ["contact", "/contact"],
  ["policies", "/policies"],
  ["booking", "/booking"],
];

const only = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const forms = process.argv.includes("--desktop")
  ? ["desktop"]
  : process.argv.includes("--mobile")
    ? ["mobile"]
    : ["mobile", "desktop"];
const categories = ["performance", "accessibility", "best-practices", "seo"];

await fs.mkdir(REPORTS, { recursive: true });
const chrome = await chromeLauncher.launch({ chromeFlags: ["--headless=new", "--no-first-run"] });
const viewer = await puppeteer.connect({ browserURL: `http://127.0.0.1:${chrome.port}` });
const rows = [];
const issues = [];

try {
  for (const form of forms) {
    for (const [name, route] of pages) {
      if (only.length && !only.includes(name)) continue;
      const url = BASE + route;
      const result = await lighthouse(
        url,
        { port: chrome.port, output: "html", logLevel: "error", onlyCategories: categories },
        form === "desktop" ? desktopConfig : undefined,
      );
      const { lhr, report } = result;
      const reportFile = path.join(REPORTS, `${name}-${form}.html`);
      await fs.writeFile(reportFile, report);
      const tab = await viewer.newPage();
      await tab.setViewport({ width: 1000, height: 820, deviceScaleFactor: 1.5 });
      await tab.goto("file:///" + reportFile.replace(/\\/g, "/"), { waitUntil: "load" });
      await new Promise((r) => setTimeout(r, 1500));
      await tab.screenshot({ path: path.join(OUT, `${name}-${form}.png`) });
      await tab.close();
      const s = Object.fromEntries(categories.map((c) => [c, Math.round((lhr.categories[c].score ?? 0) * 100)]));
      rows.push({ name, route, form, ...s });
      console.log(`${form.padEnd(8)} ${name.padEnd(14)} P ${s.performance}  A ${s.accessibility}  BP ${s["best-practices"]}  SEO ${s.seo}`);

      for (const c of categories) {
        for (const ref of lhr.categories[c].auditRefs) {
          const a = lhr.audits[ref.id];
          if (ref.weight > 0 && a.score !== null && a.score < 0.9) {
            issues.push(`${form} ${name} [${c}] ${a.id}: ${a.title}${a.displayValue ? ` (${a.displayValue})` : ""}`);
          }
        }
      }
    }
  }
} finally {
  await viewer.disconnect();
  await chrome.kill();
}

const table = [
  "| Page | Route | Form | Performance | Accessibility | Best practices | SEO |",
  "|---|---|---|---|---|---|---|",
  ...rows.map((r) => `| ${r.name} | \`${r.route}\` | ${r.form} | ${r.performance} | ${r.accessibility} | ${r["best-practices"]} | ${r.seo} |`),
].join("\n");
await fs.writeFile(
  path.join(OUT, "summary.md"),
  `# Lighthouse summary\n\nLighthouse ${(await import("lighthouse/package.json", { with: { type: "json" } })).default.version}, production build served locally (${BASE}). Mobile uses Lighthouse's simulated slow-4G throttling.\n\n${table}\n`,
);
if (issues.length) console.log("\nAudits below 90:\n" + issues.join("\n"));
