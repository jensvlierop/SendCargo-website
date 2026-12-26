/** Says what is still missing before the website can go live. */
import { readFileSync } from "node:fs";
import ts from "typescript";
const code = ts.transpileModule(readFileSync(new URL("../src/site.config.ts", import.meta.url), "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
const { site } = await import(`data:text/javascript,${encodeURIComponent(code)}`), missing = [];
if (/\.example$/.test(site.url)) missing.push("url: the address of the website");
if (!site.contact.formUrl && !site.contact.email && !site.contact.whatsapp) missing.push("contact: a formUrl, an email address or a WhatsApp number, or the forms reach nobody");
if (!site.company.legalName) missing.push("company.legalName: the company in the privacy notice");
if (!site.company.address) missing.push("company.address: its address in the privacy notice");
if (!site.launched) missing.push("launched: set it to true, so that search engines may show the website");
if (missing.length) { console.log(`Fill in src/site.config.ts:\n- ${missing.join("\n- ")}`); process.exit(1); }
console.log("Everything in src/site.config.ts is filled in. Also check the list under \"Before the launch\" in docs/guide.md.");
