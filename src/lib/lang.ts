/** The two languages of the website. English lives at `/`, Arabic at `/ar/`, with the same page names. */
export type Lang = "en" | "ar";
export const LANGS: Lang[] = ["en", "ar"];
export const CUSTOMERS = ["exporters", "importers", "saudi-exporters", "projects"] as const;
export const SERVICES = ["sea-freight", "road-freight", "air-freight", "customs-clearance", "storage", "shared-containers"] as const;
export const MEMBERS = ["carriers", "warehouses", "agents", "customs-brokers"] as const;
/** Pages that are built from blocks: src/pages/[...lang]/[topic].astro with the texts of src/content/topics. */
export const TOPICS = [...CUSTOMERS, ...SERVICES, ...MEMBERS, "partners"] as const;
export type Topic = (typeof TOPICS)[number];
export const PAGES = ["", "ship", "industries", "network", "platform", "saudi-arabia", "about", "contact", "privacy", ...TOPICS] as const;
export type Page = (typeof PAGES)[number];

export const dirOf = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr");
export const href = (lang: Lang, page: Page, hash = "") => `/${[lang === "ar" ? "ar" : "", page].filter(Boolean).join("/")}/`.replace("//", "/") + hash;
/** For `getStaticPaths` of a page under `src/pages/[...lang]`. */
export const langPaths = () => LANGS.map(lang => ({ params: { lang: lang === "en" ? undefined : lang }, props: { lang } }));
/** A text in both languages. The Arabic must have the same parts as the English, which the type check enforces. */
export type Both<T> = Record<Lang, T>;
export const both = <T>(en: T, ar: T): Both<T> => ({ en, ar });
