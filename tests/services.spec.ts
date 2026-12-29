import { expect, test } from "@playwright/test";
/** The parts that explain a service: see "The parts to play with" in docs/guide.md. */
test("the scale for boxes counts the weight or the size, and fills in the form", async ({ page }) => {
  await page.goto("/air-freight/"); const set = (n: string, v: number) => page.locator(`[data-weigh] [name=${n}]`).fill(String(v)), says = page.locator("[data-weigh] [data-answer]"), on = page.locator(".weigh-steps .on");
  await expect(says).toContainText("320 kg"); await expect(page.locator("[data-bar=size]")).toHaveClass(/counts/);
  await set("kilos", 300); await expect(says).toContainText("The weight decides: 600 kg"); await expect(page.locator("[data-bar=weight]")).toHaveClass(/counts/); await expect(on).toHaveText("From 500 kg");
  await set("count", 1); await set("kilos", 5); await set("l", 20); await set("w", 20); await set("h", 20); await expect(says).toContainText("The weight decides: 5 kg"); await expect(on).toHaveText("Under 45 kg");
  await page.locator("[data-weigh] [data-ask]").click(); await expect(page.locator("[data-form] [name=goods]")).toHaveValue("1 × box of 20 × 20 × 20 cm, 5 kg each. By air.");
});
for (const [path, right] of [["/customs-clearance/", "11,520 kg"], ["/ar/customs-clearance/", "11,520 كغ"]]) test(`the paper with the mistake can be corrected on ${path}`, async ({ page }) => {
  await page.goto(path); const cell = page.locator("[data-wrong]"), fix = page.locator("[data-fix]"), says = page.locator("[data-says]"), before = await says.textContent(); await expect(cell).toHaveClass("wrong");
  await fix.click(); await expect(cell).toHaveText(right); await expect(cell).toHaveClass("right"); await expect(fix).toBeHidden(); await expect(says).toBeFocused(); expect(await says.textContent()).not.toBe(before);
});
test("the containers and the shared floor show what is yours", async ({ page }) => {
  await page.goto("/sea-freight/"); const rows = page.locator(".scale li"); await expect(rows).toHaveCount(5); await rows.nth(3).hover(); await expect(rows.nth(3)).toHaveClass(/on/); await expect(page.locator(".scale li.on")).toHaveCount(1);
  await page.goto("/shared-containers/"); await expect(page.locator(".share .goods")).toHaveCount(6); await expect(page.locator(".share .rest")).toHaveCount(18); await expect(page.locator(".load [name=count]")).toHaveValue("6"); await expect(page.locator(".load [name=box][value=c40]")).toBeChecked();
});
test("the plan of a project is read from its last day", async ({ page }) => {
  await page.goto("/projects/"); const bars = page.locator(".back .bar"), at = await bars.evaluateAll(l => l.map(b => b.getBoundingClientRect().left)); expect(at).toEqual([...at].sort((a, b) => b - a));
  await page.goto("/ar/projects/"); const ar = await bars.evaluateAll(l => l.map(b => b.getBoundingClientRect().left)); expect(ar).toEqual([...ar].sort((a, b) => a - b));
});
