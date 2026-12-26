/** An email address, or a phone number with country code. Spaces, dashes and Arabic digits are fine. */
export function reachable(value: string): boolean {
  const v = value.trim().replace(/[٠-٩]/g, d => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || /^(\+|00)[1-9]\d{7,14}$/.test(v.replace(/[\s().-]/g, ""));
}
/** The answers as text, with the questions as the visitor read them. */
export function summary(form: HTMLFormElement, data: FormData): string {
  const label = (el: Element) => el.closest("label")?.textContent?.trim() ?? "";
  return [...form.querySelectorAll(".sc-field")].map(box => {
    const el = box.querySelector<HTMLInputElement>("input,textarea")!, ask = box.querySelector("label:not(.choices label),legend")!.textContent!.trim().replace(/\s+/g, " ");
    const value = el.type === "radio" || el.type === "checkbox" ? [...box.querySelectorAll(":checked")].map(label).join(", ") : String(data.get(el.name) ?? "").trim();
    return value && `${ask}${/[?؟]$/.test(ask) ? "" : ":"} ${value}`;
  }).filter(Boolean).join("\n");
}
/** 1500 as 1,500, with the digits 0 to 9 in both languages. */
export const digits = (n: number) => n.toLocaleString("en-US");
