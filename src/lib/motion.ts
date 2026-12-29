/** Quiet movement of titles, texts and photos when they first come into view. In each part of a page one thing leads: the title rises, its text follows, and the photo opens beside them.
    Only what still lies below the screen waits, so nothing on the screen jumps and without this script everything simply stands there. How each kind moves is in site.css. */
const LEAD = "h2, .figure strong", TEXT = ".head p, .lead, .beside-text>p, .figure span, .beside-text .btn, .ticks li, .points li, .rows>div, .ask-list details, .goals article, .stacks li, .end .acts", PHOTO = ".beside-pic, .tiles .sc-photo, .tour-views, .shot";
/** The steps beside a picture move with the page already, and the words over a 3D story too. */
const NOT = ".walk .down, .walk.wide, .sources, .tour .shot, form";

export function moveIn(root: Element) {
  const low = innerHeight * 0.92, wait = (kind: string, all: string) => [...root.querySelectorAll<HTMLElement>(all)].filter(e => !e.closest(NOT) && e.getBoundingClientRect().top > low).map(e => (e.classList.add("wait", kind), e));
  const all = new Set([...wait("m-photo", PHOTO), ...wait("m-lead", LEAD), ...wait("m-text", TEXT)]);
  const done = (e: HTMLElement) => { e.classList.remove("wait", "come", "m-photo", "m-lead", "m-text"); e.style.removeProperty("--late"); all.delete(e); };
  const see = new IntersectionObserver(entries => {
    // What comes into view together goes from the top down, close behind each other: the first gaps are the largest, so that a long list doesn't make anybody wait.
    let n = 0; for (const { target, isIntersecting } of entries) { if (!isIntersecting) continue; const e = target as HTMLElement; see.unobserve(e); if (e.classList.contains("m-text")) n++; e.style.setProperty("--late", `${e.classList.contains("m-text") ? Math.round(130 * Math.sqrt(n)) : e.closest(".tiles") ? [...e.closest("ul")!.children].indexOf(e.closest("li")!) % 4 * 70 : 0}ms`); const go = () => { if (!all.has(e) || e.classList.contains("come")) return; e.classList.add("come"); e.classList.remove("wait"); e.addEventListener("animationend", x => { if (x.target === e) done(e); }); };
      // A photo opens when it is there, but nobody looks at an empty place for longer than a moment.
      const img = e.classList.contains("m-photo") ? e.querySelector("img") : null; if (img && !img.complete) { img.addEventListener("load", go, { once: true }); setTimeout(go, 700); } else go(); }
  }, { rootMargin: "0px 0px -8% 0px" });
  for (const e of all) see.observe(e);
  // Somebody who prints, or reaches something with the keyboard, doesn't wait for it.
  addEventListener("beforeprint", () => { for (const e of all) done(e); }); root.addEventListener("focusin", e => { for (let x = e.target as HTMLElement | null; x && x !== root; x = x.parentElement) if (all.has(x)) done(x); });
}
