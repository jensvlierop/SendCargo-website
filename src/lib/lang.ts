/** The two languages of the website. English lives at `/`, Arabic at `/ar/`, with the same page names. */
export type Lang = "en" | "ar";
export const LANGS: Lang[] = ["en", "ar"];
export const PAGES = ["", "ship", "network", "platform", "saudi-arabia", "about", "contact", "privacy"] as const;
export type Page = (typeof PAGES)[number];

export const dirOf = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr");
export const href = (lang: Lang, page: Page, hash = "") => `/${[lang === "ar" ? "ar" : "", page].filter(Boolean).join("/")}/`.replace("//", "/") + hash;
/** For `getStaticPaths` of a page under `src/pages/[...lang]`. */
export const langPaths = () => LANGS.map(lang => ({ params: { lang: lang === "en" ? undefined : lang }, props: { lang } }));
/** A text in both languages. The Arabic must have the same parts as the English, which the type check enforces. */
export type Both<T> = Record<Lang, T>;
export const both = <T>(en: T, ar: T): Both<T> => ({ en, ar });
