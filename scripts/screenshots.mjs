// Before/after screenshots of every page, desktop (1440px) and mobile (390px).
// Usage: node scripts/screenshots.mjs [--before] [--after] [page ...]
//   before = the current live site, after = this build (BASE_URL, default http://localhost:3000)
// Writes docs/screenshots/{before,after}/<page>-<desktop|mobile>.jpg.
// Home ("after") is a scroll-driven scene, so it is captured as four frames of the journey
// plus one full-page shot of everything below it.

import fs from "node:fs/promises";
import path from "node:path";
import puppeteer from "puppeteer-core";
import { Launcher } from "chrome-launcher";

const SITES = {
  before: "https://vasudhastayinn.com",
  after: (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
};
const pages = [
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
  ["404", "/this-page-does-not-exist"],
];
const views = {
  desktop: { width: 1440, height: 900, deviceScaleFactor: 1 },
  mobile: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};

const args = process.argv.slice(2);
const which = ["before", "after"].filter((s) => args.includes(`--${s}`));
const sites = which.length ? which : ["before", "after"];
const only = args.filter((a) => !a.startsWith("--"));

const browser = await puppeteer.launch({ executablePath: Launcher.getInstallations()[0], headless: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function settle(page) {
  // Walk down the page so lazy images load and reveal-on-scroll content appears.
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += Math.round(innerHeight * 0.6)) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.evaluate(() =>
    Promise.race([
      Promise.all([...document.images].filter((i) => !i.complete).map((i) => new Promise((r) => { i.onload = i.onerror = r; }))),
      new Promise((r) => setTimeout(r, 5000)),
    ]),
  );
  await sleep(1200);
}

try {
  for (const site of sites) {
    const dir = path.resolve("docs/screenshots", site);
    await fs.mkdir(dir, { recursive: true });
    for (const [view, viewport] of Object.entries(views)) {
      const page = await browser.newPage();
      await page.setViewport(viewport);
      for (const [name, route] of pages) {
        if (only.length && !only.includes(name)) continue;
        await page.goto(SITES[site] + route, { waitUntil: "networkidle2", timeout: 60000 });
        await sleep(800);
        await settle(page);
        const file = (suffix = "") => path.join(dir, `${name}${suffix}-${view}.jpg`);
        const journey = site === "after" && name === "home" ? await page.$(".journey") : null;

        if (journey) {
          const { top, height } = await journey.evaluate((el) => ({ top: el.offsetTop, height: el.offsetHeight }));
          const run = height - viewport.height;
          for (const [i, p] of [0, 0.3, 0.62, 0.95].entries()) {
            await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top + run * p);
            await sleep(1400);
            await page.screenshot({ path: file(`-${i + 1}`), type: "jpeg", quality: 78 });
          }
          await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top + height);
          await sleep(800);
          const full = await page.evaluate(() => document.documentElement.scrollHeight);
          await page.screenshot({
            path: file("-sections"),
            type: "jpeg",
            quality: 72,
            captureBeyondViewport: true,
            clip: { x: 0, y: top + height, width: viewport.width, height: full - (top + height) },
          });
        } else {
          await page.screenshot({ path: file(), type: "jpeg", quality: 72, fullPage: true });
        }
        console.log(`${site.padEnd(6)} ${view.padEnd(7)} ${name}`);
      }
      await page.close();
    }
  }
} finally {
  await browser.close();
}
