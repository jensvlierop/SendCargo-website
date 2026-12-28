import { expect, test, type Page } from "@playwright/test";
import { FLOWS, saudi } from "../src/content/saudi";
import { reachable } from "../src/lib/form";
import { BOXES, charged, fits, floor, PACKS } from "../src/lib/load";
import { flags, STEP_FLAGS } from "../src/content/flags";
import { codes } from "../src/content/common";
import { href, LANGS, PAGES } from "../src/lib/lang";

/** Pages that were read before, so that the links of 48 pages are not fetched again and again. */
const read = new Map<string, string>();
for (const lang of LANGS) for (const page of PAGES) test(`${lang} ${page || "home"} is complete`, async ({ page: p }) => {
  const problems: string[] = []; p.on("pageerror", e => problems.push(e.message)); p.on("response", r => { if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`); });
  for (const width of [360, 768, 1024, 1250, 1440]) {
    await p.setViewportSize({ width, height: 800 }); await p.goto(href(lang, page));
    expect(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), `wider than ${width}`).toBeLessThanOrEqual(0);
  }
  await expect(p.locator("html")).toHaveAttribute("lang", lang); await expect(p.locator("html")).toHaveAttribute("dir", lang === "ar" ? "rtl" : "ltr"); await expect(p.locator("h1")).toHaveCount(1);
  expect(await p.locator("img:not([alt])").count()).toBe(0);
  const other = lang === "en" ? "ar" : "en"; await expect(p.locator(".menu .lang")).toHaveAttribute("href", href(other, page));
  // Every link inside the website leads to a page, and to a place on it that exists.
  for (const link of new Set(await p.locator("a[href^='/'], a[href^='#']").evaluateAll(l => l.map(a => a.getAttribute("href")!)))) {
    const url = new URL(link, p.url()); if (!read.has(url.pathname)) { const r = await p.request.get(url.pathname); expect(r.status(), link).toBe(200); read.set(url.pathname, await r.text()); }
    if (url.hash) expect(read.get(url.pathname), link).toContain(`id="${url.hash.slice(1)}"`);
  }
  expect(problems).toEqual([]);
});

test("a visitor chooses another route on the map", async ({ page }) => {
  await page.goto("/"); await expect(page.locator("[data-route=rotterdam-riyadh]")).toBeVisible();
  await page.getByRole("button", { name: /Riyadh Munich/ }).click();
  await expect(page.locator("[data-route=riyadh-munich]")).toBeVisible(); await expect(page.locator("[data-route=rotterdam-riyadh]")).toBeHidden(); await expect(page.locator("[data-legs=riyadh-munich]")).toBeVisible();
  await page.locator("[data-legs=riyadh-munich] .btn").click(); await expect(page.locator("#quote-from")).toHaveValue("Riyadh"); await expect(page.locator("#quote-to")).toHaveValue("Munich");
});

test("a carrier offers to do one part of a route", async ({ page }) => {
  await page.goto("/ar/carriers/"); await page.locator("[data-legs=rotterdam-riyadh] [data-offer]").nth(1).click(); await expect(page.locator("#carrier-routes")).toHaveValue("جدة – الرياض"); await expect(page.locator("#carrier-routes")).toBeFocused();
});

test("the menu opens on a phone and closes with Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 }); await page.goto("/ar/"); const drop = page.locator(".drop").first(), link = drop.locator("a").first(); await expect(drop).toBeHidden();
  await page.locator(".menu > summary").click(); await expect(drop).toBeVisible(); await drop.locator("summary").click(); await expect(link).toBeVisible();
  await page.keyboard.press("Escape"); await expect(link).toBeHidden(); await expect(drop).toBeVisible(); await page.keyboard.press("Escape"); await expect(drop).toBeHidden();
});

test("the menu is closed when a page opens, at every width", async ({ page }) => {
  for (const width of [390, 768, 1024, 1230]) { await page.setViewportSize({ width, height: 800 }); await page.goto("/"); await expect(page.locator(".menu > summary")).toBeVisible(); await expect(page.locator(".drop").first()).toBeHidden(); }
  await page.setViewportSize({ width: 1250, height: 800 }); await page.goto("/"); await expect(page.locator(".drop summary").first()).toBeVisible();
});

test("the menu leads to the page of each kind of visitor", async ({ page }) => {
  await page.goto("/"); for (const [i, n] of [[0, 12], [1, 6]] as const) { const d = page.locator(".drop").nth(i); await d.locator("summary").click(); await expect(d.locator("a:visible")).toHaveCount(n); }
  await expect(page.locator(".drop[open]")).toHaveCount(1); await page.mouse.click(900, 700); await expect(page.locator(".drop[open]")).toHaveCount(0);
});

test("the container travels while the page scrolls", async ({ page }) => {
  await page.goto("/"); const now = page.locator(".journey-list .now h3"); const to = (share: number) => page.evaluate(s => { const j = document.querySelector<HTMLElement>(".journey")!; scrollTo({ top: j.offsetTop + (j.offsetHeight - innerHeight) * s, behavior: "instant" }); }, share);
  for (const [share, name] of [[0.05, "Collection"], [0.45, "At sea"], [0.8, "Customs"], [0.98, "Delivery"]] as const) { await to(share); await expect(now).toHaveText(name); }
  await page.emulateMedia({ reducedMotion: "reduce" }); await page.reload(); for (const h of await page.locator(".journey-list h3").all()) await expect(h).toBeVisible();
});

test("the container opens in 3D while the page scrolls", async ({ page }) => {
  test.setTimeout(90_000); await page.goto("/#3d"); const story = page.locator(".inside"); await story.scrollIntoViewIfNeeded(); await expect(story).toHaveClass(/live/, { timeout: 45_000 });
  await page.evaluate(() => { const e = document.querySelector<HTMLElement>(".inside")!; scrollTo({ top: e.offsetTop + (e.offsetHeight - innerHeight) * 0.4, behavior: "instant" }); }); await expect(story.locator("li").nth(1)).toHaveClass(/now/, { timeout: 30_000 });
});

test("the load planner shows what fits and fills in the form", async ({ page }) => {
  await page.goto("/shared-containers/"); const set = (n: string, v: number) => page.locator(`.load [name=${n}]`).fill(String(v)), says = page.locator("[data-answer]");
  await set("count", 4); await expect(says).toContainText("less than half"); await set("count", 30); await expect(says).toContainText("You need 3."); await set("height", 240); await expect(says).toContainText("Too high");
  await set("height", 100); await set("count", 12); await page.locator("[data-ask]").click(); await expect(page.locator("#quote-goods")).toHaveValue(/^12 pallets .*100 cm high.*6 tonnes/);
});

test("pallets fit as they do in real life", () => {
  const load = { count: 1, kind: "euro", height: 150, weight: 400, stack: false } as const;
  expect(floor("c20", "euro")).toHaveLength(11); expect(floor("c40", "euro")).toHaveLength(24); expect(floor("truck", "euro")).toHaveLength(33); expect(floor("truck", "block")).toHaveLength(26);
  for (const b of ["c20", "c40", "truck"] as const) for (const k of ["euro", "block"] as const) for (const p of floor(b, k)) { expect(p.x + p.l).toBeLessThanOrEqual(BOXES[b].long + 0.001); expect(p.y + p.w).toBeLessThanOrEqual(BOXES[b].wide + 0.001); }
  expect(fits("c20", { ...load, count: 11 })).toMatchObject({ units: 1, share: 1 }); expect(fits("c20", { ...load, count: 12 }).units).toBe(2); expect(fits("c20", { ...load, count: 22, height: 100, stack: true }).units).toBe(1);
  expect(fits("truck", { ...load, count: 33, weight: 1000 })).toMatchObject({ units: 2, heavy: true });
});

test("the paper check counts what is ready", async ({ page }) => {
  await page.goto("/importers/"); const count = page.locator("[data-count]"); await expect(count).toHaveText("0 of 6 ready"); for (const box of await page.locator(".papers input").all()) await box.check(); await expect(count).toContainText("6 of 6 ready. The file is complete.");
});

test("the delivery terms show who arranges which part", async ({ page }) => {
  await page.goto("/exporters/"); await page.getByRole("button", { name: "EXW" }).click(); await expect(page.locator(".term:visible .buyer")).toHaveCount(6); await page.getByRole("button", { name: "DDP" }).click(); await expect(page.locator(".term:visible .seller")).toHaveCount(6);
});

test("somebody who offers work finds the pages for companies in logistics on the home page", async ({ page }) => {
  await page.goto("/"); const carriers = page.locator("#main").getByRole("link", { name: /^Carriers/ }); await expect(carriers).toBeHidden(); await page.getByRole("radio", { name: "For companies in logistics" }).check({ force: true }); await expect(carriers).toBeVisible();
});

test("a place can be picked from the list, and from and to can change places", async ({ page }) => {
  await page.goto("/ship/"); const from = page.locator("#quote-from"), to = page.locator("#quote-to"), list = page.getByRole("listbox"), swap = page.getByRole("button", { name: "Swap from and to" }).last();
  await from.click(); await expect(list).toBeVisible(); await from.pressSequentially("jed"); await expect(list.getByRole("option")).toHaveCount(1); await page.keyboard.press("ArrowDown"); await page.keyboard.press("Enter"); await expect(from).toHaveValue("Jeddah"); await expect(list).toBeHidden();
  await to.fill("Milan"); await page.keyboard.press("Escape"); await swap.click(); await expect(from).toHaveValue("Milan"); await expect(to).toHaveValue("Jeddah");
});

test("the plus and the minus beside a slider move it by one step", async ({ page }) => {
  await page.goto("/shared-containers/"); const count = page.locator(".load [name=count]"), knobs = page.locator(".load .knob"), before = Number(await count.inputValue());
  await knobs.nth(1).click(); await expect(count).toHaveValue(String(before + 1)); await knobs.nth(0).click(); await expect(count).toHaveValue(String(before));
});

test("without 3D the load is drawn, and the story of the container has a picture", async ({ page }) => {
  await page.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null; }); const problems: string[] = []; page.on("pageerror", e => problems.push(e.message));
  await page.goto("/shared-containers/"); await page.locator(".load").scrollIntoViewIfNeeded(); await page.waitForTimeout(800); await expect(page.locator(".load-view svg").first()).toBeVisible();
  await page.goto("/"); const img = page.locator(".inside img").first(); await img.scrollIntoViewIfNeeded(); await expect(img).toBeVisible(); expect(problems).toEqual([]);
});

test("an airline charges for the weight or the room, whichever is more", () => {
  const cost = (p: (typeof PACKS)[keyof typeof PACKS]) => charged(p.l, p.h, p.w, p.weight); expect(cost(PACKS.loose)).toBe(160); expect(cost(PACKS.tight)).toBe(96); expect(charged(0.4, 0.3, 0.4, 60)).toBe(60);
});

test("boxes that are packed tightly cost less to fly", async ({ page }) => {
  test.setTimeout(90_000); await page.goto("/air-freight/#3d"); const story = page.locator("[data-story=air]"), counts = page.locator("[data-counts]"), loose = page.getByRole("radio", { name: "Loosely" }); await story.scrollIntoViewIfNeeded(); await expect(story).toHaveClass(/story/, { timeout: 45_000 });
  await page.locator(".scene-end").scrollIntoViewIfNeeded(); await page.getByRole("radio", { name: "Tightly" }).check({ force: true }); await expect(counts).toHaveText("96", { timeout: 30_000 }); await expect(page.locator("[data-mark=height]")).toHaveText("0.6 m");
  await loose.check({ force: true }); await expect(counts).toHaveText("160", { timeout: 30_000 }); await expect(page.locator("[data-mark=height]")).toHaveText("1.0 m");
});

for (const path of ["/storage/", "/ar/projects/"]) test(`the story in 3D on ${path} stays in view beside its steps`, async ({ page }) => {
  test.setTimeout(90_000); for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 800 }); await page.goto(`${path}#3d`); await page.reload(); const story = page.locator("[data-story]"), last = story.locator("li").last(); await story.scrollIntoViewIfNeeded(); await expect(story).toHaveClass(/story/, { timeout: 45_000 });
    await last.evaluate(e => { e.scrollIntoView({ block: "end", behavior: "instant" }); scrollBy({ top: 90, behavior: "instant" }); }); await expect(story.locator("canvas")).toBeInViewport({ ratio: 0.6 }); await expect(last).toHaveClass(/read/); await expect(last).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  }
});

test("with less motion or without 3D the pictures stay", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" }); for (const path of ["/air-freight/#3d", "/storage/#3d", "/projects/#3d"]) { await page.goto(path); const story = page.locator("[data-story]"); await story.scrollIntoViewIfNeeded(); await page.waitForTimeout(500); await expect(story).not.toHaveClass(/story/); await expect(story.locator("img").first()).toBeVisible(); await expect(story.locator("canvas")).toBeHidden(); }
  await page.emulateMedia({ reducedMotion: "no-preference" }); await page.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null; }); await page.goto("/storage/"); const story = page.locator("[data-story]"); await story.scrollIntoViewIfNeeded(); await page.waitForTimeout(1500); await expect(story).not.toHaveClass(/story/); await expect(story.locator("img").first()).toBeVisible();
});

test("the plan of the platform shows the work of one company", async ({ page }) => {
  for (const path of ["/platform/", "/ar/platform/"]) {
    await page.goto(path); const see = (who: string) => page.locator(`.plan-for .plan-steps li li.${who}`).first(), ground = (who: string) => see(who).evaluate(e => getComputedStyle(e).backgroundColor), none = "rgba(0, 0, 0, 0)";
    expect(await ground("customer")).not.toBe(none); await page.locator(".who-row [value=carrier]").check({ force: true }); await expect.poll(() => ground("customer")).toBe(none); expect(await ground("carrier")).not.toBe(none); await expect(see("customer")).toBeVisible();
    await page.locator(".who-row [value=all]").check({ force: true }); await expect.poll(() => ground("customer")).not.toBe(none);
  }
});

test("the lanes of the trade are as thick as their value", async ({ page }) => {
  for (const [lang, width] of [["en", 1280], ["ar", 390]] as const) { await page.setViewportSize({ width, height: 800 }); await page.goto(href(lang, "saudi-arabia")); const [out, back] = await page.locator(".flows .lane").evaluateAll(l => l.map(e => e.getBoundingClientRect().height)); expect(out / back).toBeCloseTo(FLOWS.out / FLOWS.back, 1); for (const l of LANGS) for (const k of ["out", "back"] as const) expect(saudi[l].trade[k]).toContain(FLOWS[k].toFixed(1)); }
});

test("a sector opens a quote with its goods filled in", async ({ page }) => {
  await page.goto("/industries/"); await page.locator(".goods-index a").nth(3).click(); await expect(page.locator("#food")).toBeInViewport(); await page.locator("#food .btn").click(); await expect(page.locator("#quote-goods")).toHaveValue(/Food/);
});

const step = (p: Page) => p.locator("[data-form] [data-next]").click();
const quote = async (p: Page) => { await p.fill("#quote-from", "Rotterdam"); await p.fill("#quote-to", "Riyadh"); await step(p); await p.fill("#quote-goods", "10 pallets"); await step(p); await p.fill("#quote-name", "Test"); await p.fill("#quote-reach", "test@example.com"); await p.waitForTimeout(2100); };
/** Fills in where the forms go, as src/site.config.ts does. */
const goesTo = (p: Page, to: Record<string, string>) => p.locator("[data-form]").evaluate((f, to) => { for (const k of ["url", "email", "whatsapp"]) delete (f as HTMLElement).dataset[k]; Object.assign((f as HTMLElement).dataset, to); }, to);

test("a form says what is missing and goes to the first mistake", async ({ page }) => {
  await page.goto("/carriers/"); await step(page);
  await expect(page.locator("#carrier-does-road")).toBeFocused(); await expect(page.locator("#carrier .sc-err")).toHaveCount(2); await page.check("#carrier-does-road"); await expect(page.locator("#carrier .sc-err")).toHaveCount(1);
  await page.fill("#carrier-routes", "Jeddah to Riyadh"); await step(page); await expect(page.locator("#carrier-company")).toBeFocused();
  await page.fill("#carrier-reach", "0612345678"); await page.locator("#carrier [type=submit]").click(); await expect(page.getByText("Fill in an email address, or a phone number")).toBeVisible();
  await page.locator("[data-back]").click(); await expect(page.locator("#carrier-routes")).toHaveValue("Jeddah to Riyadh");
});

test("a form without a destination says that nothing was sent", async ({ page }) => { await page.goto("/ship/"); await goesTo(page, {}); await quote(page); await page.locator("#quote [type=submit]").click(); await expect(page.getByText("Nothing was sent.")).toBeVisible(); });

test("a form sends the answers, and keeps them when sending fails", async ({ page }) => {
  let sent: Record<string, unknown> = {}, status = 500; await page.route("**/inbox", async r => { sent = r.request().postDataJSON(); await r.fulfill({ status }); });
  await page.goto("/ship/"); await goesTo(page, { url: "/inbox" }); await quote(page); await page.locator("#quote [type=submit]").click();
  await expect(page.getByText("It was not sent.")).toBeVisible(); await expect(page.locator("#quote-from")).toHaveValue("Rotterdam");
  status = 200; await page.locator("#quote [type=submit]").click(); await expect(page.getByText("Thank you. We received it.")).toBeVisible();
  expect(sent).toEqual({ form: "quote", language: "en", page: "/ship/", from: "Rotterdam", to: "Riyadh", mode: "advise", goods: "10 pallets", date: "", company: "", name: "Test", reach: "test@example.com" }); await expect(page.locator("#quote-from")).toHaveValue("");
});

for (const [topic, kind] of [["exporters", "quote"], ["importers", "quote"], ["saudi-exporters", "quote"], ["projects", "project"], ["carriers", "carrier"], ["warehouses", "warehouse"], ["agents", "agent"], ["customs-brokers", "broker"], ["partners", "partner"]] as const) test(`${topic} can reach SendCargo`, async ({ page }) => {
  let sent: Record<string, unknown> = {}; await page.route("**/inbox", async r => { sent = r.request().postDataJSON(); await r.fulfill({ status: 200 }); });
  await page.goto(`/ar/${topic}/`); await goesTo(page, { url: "/inbox" }); await page.waitForTimeout(2100);
  for (;;) {
    for (const el of await page.locator(`#${kind} :is(input,textarea)[required]:visible:not([type=radio])`).all()) await el.fill((await el.getAttribute("type")) === "date" ? "2027-03-01" : (await el.getAttribute("name")) === "reach" ? "+966 50 123 4567" : "اختبار");
    const box = page.locator(`#${kind} [type=checkbox]:visible`).first(); if (await box.count()) await box.check(); const next = page.locator("[data-next]"); if (!(await next.count()) || !(await next.isVisible())) break; await next.click();
  }
  await page.locator(`#${kind} [type=submit]`).click(); await expect(page.getByText("شكرًا لكم، وصلنا طلبكم.")).toBeVisible(); expect(sent).toMatchObject({ form: kind, language: "ar", page: `/ar/${topic}/`, reach: "+966 50 123 4567" });
});

test("the contact form opens on the subject of the link", async ({ page }) => { await page.goto("/ar/contact/?subject=partnership"); await expect(page.locator("#contact-subject-partnership")).toBeChecked(); });

test("an email address or a phone number with country code can be reached", () => {
  for (const good of ["a@b.sa", "+966 50 123 4567", "0031 6 12345678", "+٩٦٦٥٠١٢٣٤٥٦٧"]) expect(reachable(good), good).toBe(true);
  for (const bad of ["", "a@b", "0501234567", "call me"]) expect(reachable(bad), bad).toBe(false);
});

test("each signal flag has one meaning, and it stands beside the flag on every page", async ({ page }) => {
  expect(new Set(STEP_FLAGS).size).toBe(6); for (const lang of LANGS) expect(new Set(STEP_FLAGS.map(f => flags[lang].list[f].says)).size).toBe(6); expect(new Set(Object.values(codes)).size).toBe(Object.keys(codes).length);
  for (const lang of LANGS) for (const p of PAGES) {
    await page.goto(href(lang, p));
    const alone = await page.locator("[data-flag]").evaluateAll(l => l.filter(f => !f.closest(".sign")).map(f => [f.getAttribute("data-flag")!, f.closest("li, .plan-head, .says, .step-flag")?.textContent ?? ""]));
    for (const [flag, words] of alone) expect(words, `${lang} ${p}: ${flag}`).toContain(flags[lang].list[flag as "K"].says);
    expect(await page.locator(".sign").count(), `${lang} ${p}`).toBeLessThanOrEqual(1);
  }
});

test("the map on the home page runs in 3D, and is a picture without it", async ({ page }) => {
  test.setTimeout(90_000); await page.goto("/"); await expect(page.locator(".hero-still.wide")).toBeVisible(); await expect(page.locator(".hero-tags")).toBeHidden();
  await page.goto("/ar/#3d"); await page.reload(); await expect(page.locator(".hero")).toHaveClass(/live/, { timeout: 45_000 }); await expect(page.locator("[data-at=rotterdam]")).toHaveClass(/on/); await expect(page.locator("[data-at=riyadh]")).toBeInViewport();
});
