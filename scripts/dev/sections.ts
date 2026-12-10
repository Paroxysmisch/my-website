// Screenshot each section at its top. Usage: bun scripts/dev/sections.ts <width> <height> <theme> [ids...]
import puppeteer from "puppeteer-core";
const [w = "1440", h = "900", theme = "dark", ...ids] = process.argv.slice(2);
const list = ids.length ? ids : ["hero", "about", "research", "projects", "education", "experience", "news", "contact"];
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage();
await page.setViewport({ width: +w, height: +h, isMobile: +w < 640, hasTouch: +w < 640 });
page.on("pageerror", (e) => console.log("[pageerror]", e.message));
await page.goto(`http://localhost:4322/?theme=${theme}`, { waitUntil: "load" });
await page.waitForFunction(() => document.documentElement.classList.contains("scene-on"), { timeout: 30000 });
for (const id of list) {
  const off = +(process.env.OFF ?? 0);
  await page.evaluate((i, o) => scrollTo(0, (document.getElementById(i) as HTMLElement).getBoundingClientRect().top + scrollY + o), id, off);
  await new Promise((r) => setTimeout(r, 2200));
  await page.screenshot({ path: `/tmp/sec-${id}-${w}.png` });
}
await browser.close();
