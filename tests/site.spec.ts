import { expect, test, type Page } from "@playwright/test";
import { FLOWS, saudi } from "../src/content/saudi";
import { reachable } from "../src/lib/form";
import { BOXES, charged, fits, floor, PACKS } from "../src/lib/load";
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

test("a carrier chooses another route on the map", async ({ page }) => {
  await page.goto("/carriers/"); await expect(page.locator("[data-route=rotterdam-riyadh]")).toBeVisible();
  await page.getByRole("button", { name: /Riyadh Munich/ }).click();
  await expect(page.locator("[data-route=riyadh-munich]")).toBeVisible(); await expect(page.locator("[data-route=rotterdam-riyadh]")).toBeHidden(); await expect(page.locator("[data-legs=riyadh-munich]")).toBeVisible();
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

test("every page has the same shape: one opening, a few parts, one tool and one 3D part at most, and one last step", async ({ page }) => {
  for (const lang of LANGS) for (const p of PAGES) {
    await page.goto(href(lang, p)); const parts = page.locator("#main > section"), at = `${lang} ${p || "home"}`;
    expect(await page.locator("#main > :is(.opening, .top-ask), #main > .band h1").count(), at).toBe(1);
    expect(await parts.count(), at).toBeLessThanOrEqual(p === "industries" ? 8 : 7);
    for (const one of [".load, .terms, .routes, .papers", ".load, [data-story]"]) expect(await page.locator(`#main :is(${one})`).count(), at).toBeLessThanOrEqual(1);
    if (!["contact", "privacy"].includes(p)) await expect(parts.last(), at).toHaveClass(/ask|end/); expect(await page.locator("#main [data-form]").count(), at).toBeLessThanOrEqual(1);
  }
});

test("the container follows the page, and each step can be chosen", async ({ page }) => {
  test.setTimeout(120_000); for (const [path, width] of [["/", 1280], ["/ar/", 390]] as const) {
    await page.setViewportSize({ width, height: 800 }); await page.goto(`${path}#3d`); await page.reload(); const story = page.locator("[data-walk].wide"), steps = story.locator(".down > li"); await expect(steps).toHaveCount(await story.locator(".walk-jump li").count());
    await story.scrollIntoViewIfNeeded(); await expect(story).toHaveClass(/live/, { timeout: 60_000 }); const last = steps.last();
    if (width > 899) { const jump = story.locator(".walk-jump a").last(); await jump.click(); await expect(jump).toHaveAttribute("aria-current", "step"); } else await last.evaluate(e => e.scrollIntoView({ block: "center", behavior: "instant" }));
    await expect(last).toHaveClass(/now/); await expect(last.locator("h3")).toBeInViewport({ ratio: 1 }); await expect(story.locator("canvas")).toBeInViewport({ ratio: 0.9 }); expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  }
});

test("words on a photo can be read", async ({ page }) => {
  // Each photo lies half clear over the dark green. Its bright parts keep a contrast of 4.5 with white, as `python art/veil.py` works out.
  test.setTimeout(120_000); for (const width of [390, 1440]) for (const p of PAGES) { await page.setViewportSize({ width, height: 844 }); await page.goto(href("en", p)); for (const [name, contrast] of await page.locator("#main .sc-photo.sc-veil img").evaluateAll(l => Promise.all(l.map(async e => {
    const i = e as HTMLImageElement; i.loading = "eager"; await i.decode(); const c = document.createElement("canvas"); c.width = 48; c.height = 32; const x = c.getContext("2d")!; x.fillStyle = getComputedStyle(i.parentElement!).backgroundColor; x.fillRect(0, 0, 48, 32); x.globalAlpha = Number(getComputedStyle(i).opacity); x.imageSmoothingQuality = "high"; const box = i.getBoundingClientRect(), k = Math.max(box.width / i.naturalWidth, box.height / i.naturalHeight), w = box.width / k, h = box.height / k, [ax, ay] = getComputedStyle(i).objectPosition.split(" ").map(v => parseFloat(v) / 100); x.drawImage(i, (i.naturalWidth - w) * ax, (i.naturalHeight - h) * ay, w, h, 0, 0, 48, 32);
    const d = x.getImageData(0, 0, 48, 32).data, lin = (v: number) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4), light: number[] = []; for (let n = 0; n < d.length; n += 4) light.push(0.2126 * lin(d[n]) + 0.7152 * lin(d[n + 1]) + 0.0722 * lin(d[n + 2]));
    return [i.currentSrc, 1.05 / (light.sort((a, b) => a - b)[Math.floor(light.length * 0.95)] + 0.05)] as const;
  })))) expect(contrast, `${p || "home"} ${width} ${name}`).toBeGreaterThan(4.3); }
});

test("the load planner shows what fits and fills in the form", async ({ page }) => {
  await page.goto("/sea-freight/"); const set = (n: string, v: number) => page.locator(`.load [name=${n}]`).fill(String(v)), says = page.locator("[data-answer]");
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

test("the home page leads to the page of every customer and every company in logistics", async ({ page }) => {
  await page.goto("/"); for (const name of ["European exporters", "Saudi importers", "Saudi exporters", "Projects and events", "Carriers", "Warehouses", "Agents", "Customs brokers"]) await expect(page.locator("#who").getByRole("link", { name: new RegExp(`^${name}`) })).toBeVisible();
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

test("without 3D the load is drawn", async ({ page }) => {
  await page.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null; }); const problems: string[] = []; page.on("pageerror", e => problems.push(e.message));
  await page.goto("/shared-containers/"); await page.locator(".load").scrollIntoViewIfNeeded(); await page.waitForTimeout(800); await expect(page.locator(".load-view svg").first()).toBeVisible(); expect(problems).toEqual([]);
});

test("an airline charges for the weight or the room, whichever is more", () => {
  const cost = (p: (typeof PACKS)[keyof typeof PACKS]) => charged(p.l, p.h, p.w, p.weight); expect(cost(PACKS.loose)).toBe(160); expect(cost(PACKS.tight)).toBe(96); expect(charged(0.4, 0.3, 0.4, 60)).toBe(60);
});

test("boxes that are packed tightly cost less to fly", async ({ page }) => {
  test.setTimeout(90_000); await page.goto("/air-freight/#3d"); const story = page.locator("[data-story=air]"), counts = page.locator("[data-counts]"), loose = page.getByRole("radio", { name: "Loosely" }); await story.scrollIntoViewIfNeeded(); await expect(story).toHaveClass(/live/, { timeout: 45_000 });
  await page.locator(".scene-end").scrollIntoViewIfNeeded(); await page.getByRole("radio", { name: "Tightly" }).check({ force: true }); await expect(counts).toHaveText("96", { timeout: 30_000 }); await expect(page.locator("[data-mark=height]")).toHaveText("0.6 m");
  await loose.check({ force: true }); await expect(counts).toHaveText("160", { timeout: 30_000 }); await expect(page.locator("[data-mark=height]")).toHaveText("1.0 m");
});

for (const path of ["/storage/", "/ar/projects/", "/carriers/", "/ar/saudi-exporters/", "/importers/", "/warehouses/"]) test(`the story in 3D on ${path} stays in view beside its steps`, async ({ page }) => {
  test.setTimeout(120_000); for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 800 }); await page.goto(`${path}#3d`); await page.reload(); const story = page.locator("[data-story]"), last = story.locator("li").last(); await story.scrollIntoViewIfNeeded(); await expect(story).toHaveClass(/live/, { timeout: 45_000 });
    await last.evaluate(e => { e.scrollIntoView({ block: "end", behavior: "instant" }); scrollBy({ top: 90, behavior: "instant" }); }); await expect(story.locator("canvas")).toBeInViewport({ ratio: 0.6 }); await expect(last).toHaveClass(/now/); await expect(last).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  }
});

test("with less motion or without 3D the pictures stay", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" }); for (const path of ["/air-freight/#3d", "/storage/#3d", "/projects/#3d", "/#3d"]) { await page.goto(path); const story = page.locator("[data-story]"); await story.scrollIntoViewIfNeeded(); await page.waitForTimeout(500); await expect(story).not.toHaveClass(/live/); await expect(story.locator("img").first()).toBeVisible(); }
  await page.emulateMedia({ reducedMotion: "no-preference" }); await page.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null; }); await page.goto("/storage/"); const story = page.locator("[data-story]"); await story.scrollIntoViewIfNeeded(); await page.waitForTimeout(1500); await expect(story).not.toHaveClass(/live/); await expect(story.locator("img").first()).toBeVisible();
});

test("the plan of the platform shows the work of one company", async ({ page }) => {
  for (const path of ["/platform/", "/ar/platform/"]) {
    await page.goto(path); const see = (who: string) => page.locator(`.plan-for .plan-steps li li.${who}`).first(), ground = (who: string) => see(who).evaluate(e => getComputedStyle(e).backgroundColor), none = "rgba(0, 0, 0, 0)";
    expect(await ground("customer")).not.toBe(none); await page.locator(".who-row [value=carrier]").check({ force: true }); await expect.poll(() => ground("customer")).toBe(none); expect(await ground("carrier")).not.toBe(none); await expect(see("customer")).toBeVisible();
    await page.locator(".who-row [value=all]").check({ force: true }); await expect.poll(() => ground("customer")).not.toBe(none);
  }
});

test("the trade in both directions stands there in containers, and the words say the same", async ({ page }) => {
  test.setTimeout(90_000); await page.goto("/ar/saudi-arabia/#3d"); const stacks = page.locator("[data-story=stacks]"); await expect(stacks).toHaveAttribute("data-out", String(FLOWS.out)); await expect(stacks).toHaveAttribute("data-back", String(FLOWS.back)); await stacks.scrollIntoViewIfNeeded(); await expect(stacks).toHaveClass(/live/, { timeout: 60_000 });
  for (const l of LANGS) for (const k of ["out", "back"] as const) expect(saudi[l].trade[k]).toContain(FLOWS[k].toFixed(1));
});

test("the six parts of the way stand above the delivery terms, but not without 3D or with less motion", async ({ page }) => {
  test.setTimeout(90_000); const chain = page.locator("[data-story=chain]"); await page.emulateMedia({ reducedMotion: "reduce" }); await page.goto("/exporters/#3d"); await page.locator(".terms").scrollIntoViewIfNeeded(); await page.waitForTimeout(500); await expect(chain).toBeHidden();
  await page.emulateMedia({ reducedMotion: "no-preference" }); await page.goto("/ar/exporters/#3d"); await page.reload(); await page.locator(".terms").scrollIntoViewIfNeeded(); await expect(chain).toBeVisible({ timeout: 60_000 }); await page.getByRole("button", { name: "DDP" }).click(); await expect(page.locator(".term:visible .seller")).toHaveCount(6);
});

test("all text uses the two type families in the eight sizes of the design system", async ({ page }) => {
  // Left out: the names on a small map, and a link in the other language, which has the sizes of that language.
  for (const width of [390, 1440]) for (const lang of LANGS) for (const p of PAGES) {
    await page.setViewportSize({ width, height: 800 }); await page.goto(href(lang, p)); const odd = await page.evaluate(() => {
      const roles = ["display", "title", "heading", "lead", "body", "strong", "label", "caption"], probe = document.body.appendChild(document.createElement("p")), key = (e: Element) => { const s = getComputedStyle(e); return `${parseFloat(s.fontSize).toFixed(1)} ${s.fontFamily.split(",")[0]} ${s.fontWeight}`; }, good = new Set(roles.map(r => { probe.style.font = `var(--sc-${r})`; return key(probe); })); probe.remove(); const bad = new Set<string>();
      for (const e of document.querySelectorAll("body *:not(script,style,svg *,option)")) { if (![...e.childNodes].some(n => n.nodeType === 3 && n.textContent!.trim()) || e.closest(".stop, .np-stop, body [lang]")) continue; const k = key(e), size = k.slice(0, k.lastIndexOf(" ")); if (!good.has(k) && !(e.matches("b, strong, .sc-strong, [aria-current]") && [...good].some(g => g.startsWith(`${size} `)))) bad.add(`${e.tagName}.${e.className} in .${e.parentElement!.className}: ${k}`); } return [...bad];
    }); expect.soft(odd, `${lang} ${p || "home"} ${width}`).toEqual([]);
  }
});

test("titles, texts and photos move in once, and everything stands there in the end", async ({ page }) => {
  for (const path of ["/", "/ar/about/", "/saudi-arabia/"]) for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 800 }); await page.goto(path); const waiting = page.locator("#main .wait"), onScreen = () => waiting.evaluateAll(l => l.filter(e => { const r = e.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight * 0.9; }).length); expect(await waiting.count()).toBeGreaterThan(3); expect(await onScreen()).toBe(0);
    for (let y = 0, end = await page.evaluate(() => document.documentElement.scrollHeight); y < end; y += 500) { await page.evaluate(y => scrollTo({ top: y, behavior: "instant" }), y); await expect.poll(onScreen).toBe(0); }
    await expect(waiting).toHaveCount(0); await expect(page.locator("#main .come")).toHaveCount(0, { timeout: 8000 });
  }
  await page.emulateMedia({ reducedMotion: "reduce" }); await page.goto("/about/"); await page.waitForTimeout(300); await expect(page.locator("#main .wait")).toHaveCount(0);
});

test("a sector opens a quote with its goods filled in", async ({ page }) => {
  await page.goto("/industries/"); await page.locator(".jump a").nth(3).click(); await expect(page.locator("#food")).toBeInViewport(); await page.locator("#food .btn").click(); await expect(page.locator("#quote-goods")).toHaveValue(/Food/);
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

test("each place has a code of its own", () => { expect(new Set(Object.values(codes)).size).toBe(Object.keys(codes).length);
});
