import { expect, test } from "@playwright/test";
import { plan, type Party } from "../src/content/plan";

/** Each page shows the six steps with their flags, and only the steps of its own company are solid. */
const parts: [string, Party][] = [["carriers", "carrier"], ["warehouses", "warehouse"], ["agents", "agent"], ["customs-brokers", "broker"], ["importers", "customer"]];
for (const [page, who] of parts) for (const lang of ["en", "ar"] as const) test(`${lang} ${page} shows its own part in the plan`, async ({ page: p }) => {
  await p.goto(`${lang === "ar" ? "/ar" : ""}/${page}/`); const steps = p.locator(".part-steps > li"), own = plan[lang].steps.map(s => s.does[who]).filter(Boolean) as string[];
  await expect(steps).toHaveCount(6); await expect(steps.locator(".flag")).toHaveCount(6); expect(await steps.locator(".flag").evaluateAll(l => l.map(f => (f as SVGElement).dataset.flag).join(""))).toBe("KPHQMC");
  await expect(steps.locator(".part-you")).toHaveCount(own.length); for (const [i, x] of own.entries()) await expect(steps.locator(".part-you").nth(i)).toContainText(x);
});
