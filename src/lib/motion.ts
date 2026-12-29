/** Quiet movement of titles, texts and photos when they first come into view. Each kind of part has its own small movement, which fits what it is, so that a page doesn't repeat one trick.
    Only what still lies below the screen waits, so nothing on the screen jumps and without this script everything simply stands there. How each kind moves is in site.css. */
const KINDS = {
  photo: ".beside-pic", side: ".beside.flip .beside-pic", tile: ".tiles li", shot: ".tour-views, .shot",
  title: "h2", sharp: ".figure strong", draw: ".points li, .rows>div, .ask-list details, .end-way", text: ".head p, .lead, .beside-text>p, .figure span, .beside-text .btn, .ticks li, .goals article, .stacks li, .end .acts",
};
/** The steps beside a picture move with the page already, and the words over a 3D story too. */
const NOT = ".walk .down, .walk.wide, .sources, .tour .shot, form";

export function moveIn(root: Element) {
  const low = innerHeight * 0.92, wait = (all: string) => [...root.querySelectorAll<HTMLElement>(all)].filter(e => !e.closest(NOT) && e.getBoundingClientRect().top > low);
  // A photo in a mirrored part has two kinds. The last one counts.
  const kinds = Object.entries(KINDS), kind = new Map<HTMLElement, string>(); for (const [k, all] of kinds) for (const e of wait(all)) kind.set(e, k); for (const [e, k] of kind) e.classList.add("wait", `m-${k}`);
  const all = new Set(kind.keys()), row = (e: HTMLElement) => ["text", "draw"].includes(kind.get(e)!);
  const done = (e: HTMLElement) => { e.classList.remove("wait", "come", `m-${kind.get(e)}`); e.style.removeProperty("--late"); all.delete(e); };
  const see = new IntersectionObserver(entries => {
    // What comes into view together goes from the top down, close behind each other: the first gaps are the largest, so that a long list doesn't make anybody wait.
    let n = 0; for (const { target, isIntersecting } of entries) { if (!isIntersecting) continue; const e = target as HTMLElement; see.unobserve(e); if (row(e)) n++; e.style.setProperty("--late", `${row(e) ? Math.round(110 * Math.sqrt(n)) : e.closest(".tiles") ? [...e.closest("ul")!.children].indexOf(e.closest("li")!) % 4 * 110 : 0}ms`); const go = () => { if (!all.has(e) || e.classList.contains("come")) return; e.classList.add("come"); e.classList.remove("wait"); e.addEventListener("animationend", x => { if (x.target === e) done(e); }); };
      // A photo appears when it is there, but nobody looks at an empty place for longer than a moment.
      const img = e.querySelector("img"); if (img && !img.complete) { img.addEventListener("load", go, { once: true }); setTimeout(go, 700); } else go(); }
  }, { rootMargin: "0px 0px -8% 0px" });
  for (const e of all) see.observe(e);
  // Somebody who prints, or reaches something with the keyboard, doesn't wait for it.
  addEventListener("beforeprint", () => { for (const e of all) done(e); }); root.addEventListener("focusin", e => { for (let x = e.target as HTMLElement | null; x && x !== root; x = x.parentElement) if (all.has(x)) done(x); });
}
