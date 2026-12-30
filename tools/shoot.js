// Takes the pictures in reference/ again, see the readme.
const puppeteer = require("puppeteer");
const [site, pacer, out] = ["https://simoncor.net", process.env.PACER, "/work/reference/"];
const wide = { width: 1440, height: 900 };
const phone = { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true };

(async () => {
  const browser = await puppeteer.launch({
    executablePath: "/usr/bin/chromium-browser",
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"],
  });
  const page = await browser.newPage();
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  const shoot = async (name, url, view = wide, fullPage = false) => {
    await page.setViewport(view);
    await page.goto(url, { waitUntil: "networkidle2", timeout: 20000 }).catch((e) => console.log(name, e.message));
    await new Promise((done) => setTimeout(done, 2500));
    await page.screenshot({ path: out + name + ".png", fullPage });
    console.log(name, page.url());
  };

  const light = async (on) => {
    await page.evaluate((name) => localStorage.setItem("palette", name), on ? "noctalia-light" : "noctalia");
    await page.reload({ waitUntil: "load" });
  };

  await shoot("sites/simoncor-home", site);
  await light(true);
  await shoot("sites/simoncor-home-light", site);
  await light(false);
  await shoot("sites/simoncor-home-phone", site, phone);
  await shoot("sites/simoncor-docs", site + "/docs/");

  await shoot("sites/pacer-login", pacer + "/login");
  // Only ever with the demo: the pictures must not show where someone runs.
  await Promise.all([page.waitForNavigation(), page.click('form[action="/demo"] button')]);
  await shoot("sites/pacer-home", pacer + "/");
  await shoot("sites/pacer-home-phone", pacer + "/", phone);
  await shoot("sites/pacer-runs", pacer + "/runs");
  await page.setViewport(wide);
  const run = await page.$$eval('a[href*="/runs/"]:not([href$="/trash"])', (links) => links[0].href);
  // Not as a full page: that resizes, and the graphs and the map are then half drawn.
  await shoot("sites/pacer-run", run, { width: 1440, height: 1420 });
  await light(true);
  await shoot("sites/pacer-run-light", run, { width: 1440, height: 1420 });
  await light(false);
  await shoot("sites/pacer-run-phone", run, phone);
  await shoot("sites/pacer-settings", pacer + "/settings", wide, true);

  await page.setViewport(wide);
  await page.goto("file:///work/example.html");
  for (const [name, part] of Object.entries({
    bar: ".titlebar", buttons: ".block:nth-of-type(2)", choices: ".block:nth-of-type(3)",
    rows: ".block:nth-of-type(4)", "plus-list": ".block:nth-of-type(5)", "git-log": ".block:nth-of-type(6)",
    numbers: ".block:nth-of-type(7)", "big-bars": ".block:nth-of-type(8)",
    "small-bars": ".block:nth-of-type(9)", graph: ".block:nth-of-type(10)", "day-bars": ".block:nth-of-type(11)",
  })) await (await page.$(part)).screenshot({ path: `${out}parts/${name}.png` });
  await page.hover(".help button");
  await (await page.$(".block:nth-of-type(6)")).screenshot({ path: out + "parts/help.png" });
  await page.mouse.move(0, 0);
  const noGutter = () => page.evaluate(() => { document.documentElement.style.scrollbarGutter = "auto"; });
  // As high as the page, not as a full page: that repeats the glow of the background halfway.
  await page.setViewport({ width: 1440, height: await page.evaluate(() => document.querySelector(".desk").offsetHeight) });
  await noGutter();
  await page.screenshot({ path: out + "parts/all-dark.png" });
  await light(true);
  await noGutter();
  await page.screenshot({ path: out + "parts/all-light.png" });
  await light(false);
  await page.setViewport(wide);
  await page.click(".palette-toggle");
  await (await page.$(".palette-panel")).screenshot({ path: out + "parts/palette.png" });
  await page.keyboard.press("Escape");
  await page.evaluate(() => document.getElementById("confirm").showModal());
  await (await page.$("#confirm")).screenshot({ path: out + "parts/dialog.png" });
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
