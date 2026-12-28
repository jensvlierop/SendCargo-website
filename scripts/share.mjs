/** Draws the pictures that show when somebody shares a link (public/share-en.jpg and share-ar.jpg) from the opening of the home page.
    Start `npm run preview` first. Set CHROME when Playwright finds no browser. */
import { chromium } from "@playwright/test";
const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined }), page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
for (const [lang, path] of [["en", "/"], ["ar", "/ar/"]]) {
  await page.goto((process.env.BASE ?? "http://localhost:4321") + path);
  await page.addStyleTag({ content: ".menu,.hero-foot{display:none!important}.hero{margin:0!important;height:630px!important;min-height:0!important;border-radius:0!important}" }); await page.waitForLoadState("networkidle");
  await page.screenshot({ path: `public/share-${lang}.jpg`, type: "jpeg", quality: 84 });
}
await browser.close();
