import puppeteer from "puppeteer-core";
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:4322/", { waitUntil: "load" });
await new Promise((r) => setTimeout(r, 1500));
const tops = (await page.evaluate(() => [...document.querySelectorAll("section[data-chapter]")].map((e) => Math.round(e.getBoundingClientRect().top + scrollY)))) as number[];
console.log("tops", tops.join(" "));
await page.mouse.move(400, 400);
const run = async (label: string, start: number, steps: number, delta: number) => {
  await page.evaluate((y) => scrollTo(0, y), start); await new Promise((r) => setTimeout(r, 400));
  for (let i = 0; i < steps; i++) { await page.mouse.wheel({ deltaY: delta }); await new Promise((r) => setTimeout(r, 30)); }
  await new Promise((r) => setTimeout(r, 1500));
  console.log(label.padEnd(40), start, "->", await page.evaluate(() => Math.round(scrollY)));
};
const a = tops[1] as number, b = tops[2] as number;
await run("small scroll down from About title", a, 3, 100);
await run("medium scroll down inside About", a + 300, 4, 100);
await run("scroll down to near Research title", b - 500, 3, 100);
await run("fast flick past Research title", b - 300, 5, 120);
await run("scroll up inside About (far from title)", a + 900, 3, -100);
await run("scroll up near About title", a + 450, 3, -100);
await browser.close();
