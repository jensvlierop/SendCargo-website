import { expect, test, type Page } from "@playwright/test";
import { reachable } from "../src/lib/form";
import { href, LANGS, PAGES } from "../src/lib/lang";

for (const lang of LANGS) for (const page of PAGES) test(`${lang} ${page || "home"} is complete`, async ({ page: p }) => {
  const problems: string[] = []; p.on("pageerror", e => problems.push(e.message)); p.on("response", r => { if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`); });
  for (const width of [360, 768, 1024, 1440]) {
    await p.setViewportSize({ width, height: 800 }); await p.goto(href(lang, page));
    expect(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), `wider than ${width}`).toBeLessThanOrEqual(0);
  }
  await expect(p.locator("html")).toHaveAttribute("lang", lang); await expect(p.locator("html")).toHaveAttribute("dir", lang === "ar" ? "rtl" : "ltr"); await expect(p.locator("h1")).toHaveCount(1);
  expect(await p.locator("img:not([alt])").count()).toBe(0);
  const other = lang === "en" ? "ar" : "en"; await expect(p.locator(".menu .lang")).toHaveAttribute("href", href(other, page));
  // Every link inside the website leads to a page, and to a place on it that exists.
  for (const link of new Set(await p.locator("a[href^='/'], a[href^='#']").evaluateAll(l => l.map(a => a.getAttribute("href")!)))) {
    const url = new URL(link, p.url()), r = await p.request.get(url.href); expect(r.status(), link).toBe(200); if (url.hash) expect(await r.text(), link).toContain(`id="${url.hash.slice(1)}"`);
  }
  expect(problems).toEqual([]);
});

test("a visitor chooses another route on the map", async ({ page }) => {
  await page.goto("/"); await expect(page.locator("[data-route=rotterdam-riyadh]")).toBeVisible();
  await page.getByRole("button", { name: /Riyadh Munich/ }).click();
  await expect(page.locator("[data-route=riyadh-munich]")).toBeVisible(); await expect(page.locator("[data-route=rotterdam-riyadh]")).toBeHidden(); await expect(page.getByRole("button", { name: /Riyadh Munich/ })).toHaveAttribute("aria-pressed", "true");
});

test("the menu opens on a phone and closes with Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 }); await page.goto("/ar/"); const link = page.locator(".menu nav a").first(); await expect(link).toBeHidden();
  await page.locator(".menu summary").click(); await expect(link).toBeVisible(); await page.keyboard.press("Escape"); await expect(link).toBeHidden();
});

const quote = async (p: Page) => { await p.fill("#quote-from", "Rotterdam"); await p.fill("#quote-to", "Riyadh"); await p.fill("#quote-goods", "10 pallets"); await p.fill("#quote-name", "Test"); await p.fill("#quote-reach", "test@example.com"); await p.waitForTimeout(2100); };
/** Fills in where the forms go, as src/site.config.ts does. */
const goesTo = (p: Page, to: Record<string, string>) => p.locator("[data-form]").evaluate((f, to) => { for (const k of ["url", "email", "whatsapp"]) delete (f as HTMLElement).dataset[k]; Object.assign((f as HTMLElement).dataset, to); }, to);

test("a form says what is missing and goes to the first mistake", async ({ page }) => {
  await page.goto("/network/"); await page.locator("#join [type=submit]").click();
  await expect(page.locator("#join-company")).toBeFocused(); await expect(page.locator("#join .sc-err")).toHaveCount(6); await expect(page.getByText("Choose at least one.")).toBeVisible();
  await page.fill("#join-company", "Test"); await expect(page.locator("#join .sc-err")).toHaveCount(5);
  await page.fill("#join-reach", "0612345678"); await expect(page.getByText("Fill in an email address, or a phone number")).toBeVisible();
});

test("a form without a destination says that nothing was sent", async ({ page }) => { await page.goto("/ship/"); await goesTo(page, {}); await quote(page); await page.locator("#quote [type=submit]").click(); await expect(page.getByText("Nothing was sent.")).toBeVisible(); });

test("a form sends the answers, and keeps them when sending fails", async ({ page }) => {
  let sent: Record<string, unknown> = {}, status = 500; await page.route("**/inbox", async r => { sent = r.request().postDataJSON(); await r.fulfill({ status }); });
  await page.goto("/ship/"); await goesTo(page, { url: "/inbox" }); await quote(page); await page.locator("#quote [type=submit]").click();
  await expect(page.getByText("It was not sent.")).toBeVisible(); await expect(page.locator("#quote-from")).toHaveValue("Rotterdam");
  status = 200; await page.locator("#quote [type=submit]").click(); await expect(page.getByText("Thank you. We received it.")).toBeVisible();
  expect(sent).toEqual({ form: "quote", language: "en", from: "Rotterdam", to: "Riyadh", goods: "10 pallets", date: "", name: "Test", reach: "test@example.com" }); await expect(page.locator("#quote-from")).toHaveValue("");
});

test("the contact form opens on the subject of the link", async ({ page }) => { await page.goto("/ar/contact/?subject=partnership"); await expect(page.locator("#contact-subject-partnership")).toBeChecked(); });

test("an email address or a phone number with country code can be reached", () => {
  for (const good of ["a@b.sa", "+966 50 123 4567", "0031 6 12345678", "+٩٦٦٥٠١٢٣٤٥٦٧"]) expect(reachable(good), good).toBe(true);
  for (const bad of ["", "a@b", "0501234567", "call me"]) expect(reachable(bad), bad).toBe(false);
});
