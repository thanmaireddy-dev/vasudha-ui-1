// Accessibility + responsive audit: axe-core (WCAG 2.1 AA + best practices), horizontal
// overflow at five widths, heading outline and glued accessible names.
// Usage: BASE_URL=http://localhost:3000 node scripts/a11y.mjs

import fs from "node:fs/promises";
import { createRequire } from "node:module";
import puppeteer from "puppeteer-core";
import { Launcher } from "chrome-launcher";

const require = createRequire(import.meta.url);
const axeSource = await fs.readFile(require.resolve("axe-core/axe.min.js"), "utf8");
const BASE = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const routes = ["/", "/about", "/rooms", "/rooms/deluxe", "/rooms/executive", "/rooms/suite", "/sneak-peek", "/offers", "/location", "/contact", "/policies", "/booking", "/booking?checkin=2027-01-10&checkout=2027-01-12&guests=2&room=suite", "/missing-page"];
const widths = [320, 375, 768, 1024, 1440];

const browser = await puppeteer.launch({
  executablePath: Launcher.getInstallations()[0],
  headless: true,
});
let problems = 0;
const log = (m) => {
  problems++;
  console.log("  ✗ " + m);
};

try {
  const page = await browser.newPage();
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  for (const route of routes) {
    console.log(route);
    for (const w of widths) {
      await page.setViewport({ width: w, height: w < 768 ? 812 : 900 });
      await page.goto(BASE + route, { waitUntil: "networkidle0" });
      // Scroll through so reveal-on-scroll content is shown before checking.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 400) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 40));
        }
        window.scrollTo(0, 0);
        await new Promise((r) => setTimeout(r, 300));
      });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (overflow > 0) log(`${w}px: page scrolls sideways by ${overflow}px`);

      if (w === 375 || w === 1440) {
        await page.evaluate(axeSource);
        const res = await page.evaluate(() =>
          window.axe.run(document, {
            runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"] },
          }),
        );
        for (const v of res.violations) {
          log(`${w}px axe ${v.id} (${v.impact}): ${v.help} → ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);
        }
      }
      if (w === 1440) {
        const outline = await page.evaluate(() =>
          [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")]
            .filter((h) => h.getClientRects().length)
            .map((h) => ({ l: +h.tagName[1], t: h.textContent.trim().replace(/\s+/g, " "), inner: h.innerText.replace(/\s+/g, " ").trim() })),
        );
        const h1s = outline.filter((h) => h.l === 1).length;
        if (h1s !== 1) log(`${h1s} h1 elements`);
        outline.forEach((h, i) => {
          if (i && h.l > outline[i - 1].l + 1) log(`heading level skips: h${outline[i - 1].l} → h${h.l} "${h.t}"`);
        });
        const glued = await page.evaluate(() =>
          [...document.querySelectorAll("h1,h2,h3,a,button,label")]
            .filter((el) => [...el.querySelectorAll("br")].some((br) => {
              const prev = br.previousSibling?.textContent ?? "";
              const next = br.nextSibling?.textContent ?? "";
              return prev && next && !/\s$/.test(prev) && !/^\s/.test(next);
            }))
            .map((el) => el.textContent.trim().replace(/\s+/g, " ")),
        );
        glued.forEach((t) => log(`accessible name runs words together at a <br>: "${t}"`));
      }
    }
  }
} finally {
  await browser.close();
}
console.log(problems ? `\n${problems} problem(s)` : "\nNo problems found");
process.exitCode = problems ? 1 : 0;
