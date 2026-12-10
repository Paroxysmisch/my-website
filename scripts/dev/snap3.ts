import puppeteer from "puppeteer-core";
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:4322/", { waitUntil: "load" });
await new Promise((r) => setTimeout(r, 1500));
await page.mouse.move(400, 400);
await page.evaluate(() => scrollTo(0, 3232)); await new Promise((r) => setTimeout(r, 600));
await page.evaluate(() => { (window as any).L = []; const t0 = performance.now(); addEventListener("scroll", () => (window as any).L.push(`${Math.round(performance.now() - t0)}:${Math.round(scrollY)}`)); });
for (let i = 0; i < 5; i++) { await page.mouse.wheel({ deltaY: 120 }); await new Promise((r) => setTimeout(r, 30)); }
await new Promise((r) => setTimeout(r, 1500));
console.log((await page.evaluate(() => (window as any).L)).join(" "));
await browser.close();
