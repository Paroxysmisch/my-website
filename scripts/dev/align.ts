import puppeteer from "puppeteer-core";
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:4322/?tau=6.5", { waitUntil: "load" });
await page.waitForFunction(() => document.documentElement.classList.contains("scene-on"));
await new Promise((r) => setTimeout(r, 800));
console.log(await page.evaluate(() => {
  const textLeft = (el: Element) => { const r = document.createRange(); r.selectNodeContents(el); return Math.round(r.getBoundingClientRect().left); };
  const hud = document.getElementById("hud")!, step = document.getElementById("stage-step")!;
  const hb = hud.getBoundingClientRect(), sb = step.getBoundingClientRect(), info = document.getElementById("info")!.getBoundingClientRect();
  const h = document.querySelector(".site-header")!.getBoundingClientRect();
  const rail = [...document.querySelectorAll("#rail .tag-label")].map((e) => e.getBoundingClientRect());
  return `hudTextLeft=${textLeft(hud)} stepTextLeft=${textLeft(step)} hudRight=${Math.round(hb.right)} hudTop=${Math.round(hb.top)} stepBottom=${Math.round(sb.bottom)} infoLeft=${Math.round(info.left)} header=${h.height} railLabelsTop=${Math.round(Math.min(...rail.map((r) => r.top)))} railLabelsBottom=${Math.round(Math.max(...rail.map((r) => r.bottom)))}`;
}));
await browser.close();
