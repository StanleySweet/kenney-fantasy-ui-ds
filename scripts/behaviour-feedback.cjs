// Config: BROWSER_PATH (Chrome/Edge executable), BASE_URL (dev server).
const BASE = process.env.BASE_URL || "http://localhost:5173";
const BROWSER = process.env.BROWSER_PATH || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const puppeteer = require("puppeteer-core");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: BROWSER, headless: "new" });
  const errs = [];
  const p = await b.newPage();
  p.on("pageerror", (e) => errs.push(e.message));
  await p.setViewport({ width: 1000, height: 900 });
  await p.goto(BASE + "/", { waitUntil: "networkidle0" });
  await sleep(300);
  const ok = (n, v, x = "") => console.log((v ? "PASS " : "FAIL ") + n + (x ? "  " + x : ""));
  const btn = async (t) => (await p.evaluateHandle((t) => [...document.querySelectorAll("button")].find((e) => e.textContent === t), t)).asElement();

  // avatar: broken image falls back to initials
  ok("avatar falls back to initials when the image fails", await p.evaluate(() => [...document.querySelectorAll(".fui-avatar-fallback")].some((e) => e.textContent === "AB")) && (await p.$$(".fui-avatar-image")).length === 0);
  ok("spinner exposes role=status", (await p.$$("[role=status][aria-label=Loading]")).length >= 1);

  // field: label focuses the input; validation + aria wiring
  const input = await p.evaluateHandle(() => document.querySelector("input[placeholder=Aldric]"));
  const label = await p.evaluateHandle(() => document.querySelector("label[for='" + document.querySelector("input[placeholder=Aldric]").id + "']"));
  await label.asElement().click();
  ok("clicking the label focuses the input", await p.evaluate((i) => document.activeElement === i, input));
  ok("no error before typing", (await p.$$(".fui-field-error")).length === 0);
  await p.keyboard.type("Al");
  await sleep(150);
  ok("error shows for 2 letters, input aria-invalid", (await p.$$eval(".fui-field-error", (e) => e.map((x) => x.textContent).join())) === "Use 3 to 12 letters." && (await input.asElement().evaluate((i) => i.getAttribute("aria-invalid"))) === "true");
  ok("error is announced (role=alert)", (await p.$$(".fui-field-error[role=alert]")).length === 1);

  // toast: invalid -> destructive toast; valid -> accent toast; close button dismisses
  await (await btn("Save hero")).click();
  await sleep(300);
  ok("destructive toast appears", await p.evaluate(() => !!document.querySelector(".fui-toast[data-variant=destructive]")));
  await input.asElement().click();
  await p.keyboard.type("dric");
  await sleep(100);
  await (await btn("Save hero")).click();
  await sleep(300);
  ok("accent toast appears with hero name", await p.evaluate(() => [...document.querySelectorAll(".fui-toast[data-variant=accent]")].some((t) => t.textContent.includes("Aldric"))));
  ok("two toasts stacked", (await p.$$(".fui-toast")).length === 2);
  const closeBtn = await p.$(".fui-toast button[aria-label=Dismiss]");
  await closeBtn.click();
  await sleep(500);
  ok("close button dismisses a toast", (await p.$$(".fui-toast")).length === 1);
  await (await btn("Neutral toast")).click();
  await sleep(300);
  ok("neutral toast added", (await p.$$(".fui-toast")).length === 2);
  ok("no page errors", errs.length === 0, errs.join(" | "));
  await b.close();
})();
