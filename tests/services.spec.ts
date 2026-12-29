import { expect, test } from "@playwright/test";
test("a shared container starts with a few pallets in a large container", async ({ page }) => {
  await page.goto("/shared-containers/"); await expect(page.locator(".load [name=count]")).toHaveValue("6"); await expect(page.locator(".load [name=box][value=c40]")).toBeChecked();
});
test("questions open one at a time", async ({ page }) => {
  await page.goto("/ar/sea-freight/"); const q = page.locator(".ask-list details"); await q.first().locator("summary").click(); await expect(q.first().locator("p")).toBeVisible(); await q.nth(1).locator("summary").click(); await expect(q.nth(1).locator("p")).toBeVisible(); await expect(q.first()).not.toHaveAttribute("open", "");
});
