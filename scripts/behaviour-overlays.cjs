// Config: BROWSER_PATH (Chrome/Edge executable), BASE_URL (dev server).
const BASE = process.env.BASE_URL || "http://localhost:5173";
const BROWSER = process.env.BROWSER_PATH || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const puppeteer = require("puppeteer-core");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: BROWSER, headless: "new" });
  const fresh = async () => {
    const p = await b.newPage();
    p.on("pageerror", (e) => console.log("PAGEERROR", e.message.slice(0, 200)));
    await p.setViewport({ width: 1000, height: 900 });
    await p.goto(BASE + "/", { waitUntil: "networkidle0" });
    await sleep(300);
    return p;
  };
  const btn = async (p, t) => (await p.evaluateHandle((t) => [...document.querySelectorAll("button")].find((e) => e.textContent === t), t)).asElement();
  const ok = (n, v, x = "") => console.log((v ? "PASS " : "FAIL ") + n + (x ? "  " + x : ""));

  // tooltip: hover
  let p = await fresh();
  let h = await btn(p, "Hover me");
  await h.hover();
  await sleep(700);
  ok("tooltip appears on hover", (await p.$$(".fui-tooltip")).length === 1, "text=" + (await p.$$eval(".fui-tooltip", (e) => e.map((x) => x.textContent).join())));
  await p.mouse.move(2, 2);
  await sleep(500);
  ok("tooltip hides on leave", (await p.$$(".fui-tooltip")).length === 0);

  // tooltip: keyboard focus
  p = await fresh();
  h = await btn(p, "Hover me");
  await h.focus();
  await p.keyboard.press("Tab");
  await p.keyboard.down("Shift");
  await p.keyboard.press("Tab");
  await p.keyboard.up("Shift");
  await sleep(500);
  ok("tooltip appears on keyboard focus", (await p.$$(".fui-tooltip")).length === 1);

  // dropdown
  p = await fresh();
  const a = await btn(p, "Actions");
  await a.click();
  await sleep(400);
  const items = await p.$$eval(".fui-popup-menu [role^=menuitem]", (els) => els.map((e) => e.getAttribute("role") + ":" + e.textContent));
  ok("dropdown opens", (await p.$$(".fui-popup-menu")).length === 1, JSON.stringify(items));
  await p.keyboard.press("ArrowDown");
  await sleep(100);
  const act = await p.evaluate(() => document.activeElement.textContent);
  ok("ArrowDown highlights first item", act === "Rename", act);
  await p.keyboard.press("Enter");
  await sleep(400);
  ok("Enter selects and closes", (await p.$$(".fui-popup-menu")).length === 0);

  await a.click();
  await sleep(300);
  const cb = await p.$("[role=menuitemcheckbox]");
  const before = await cb.evaluate((e) => e.getAttribute("aria-checked"));
  await cb.click();
  await sleep(300);
  ok("checkbox item closes menu on click", (await p.$$(".fui-popup-menu")).length === 0, "was aria-checked=" + before);

  await a.click();
  await sleep(300);
  await p.keyboard.press("Escape");
  await sleep(300);
  ok("Escape closes", (await p.$$(".fui-popup-menu")).length === 0);
  await b.close();
})();
