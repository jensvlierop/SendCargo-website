/** What moves while somebody scrolls. Each movement is asked for in the page with a data attribute, and none of them hides a text that is not read yet.
    data-slow: a picture that moves slower than its frame. data-grow: a panel that opens to its full width. data-words: a sentence that lights up word by word.
    data-line: a list whose line fills as you read. Somebody who asked for less motion sees everything in its last state. */
import { gsap, ScrollTrigger } from "./gsap";
gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
  for (const el of gsap.utils.toArray<HTMLElement>("[data-slow]")) gsap.fromTo(el.firstElementChild, { yPercent: 0 }, { yPercent: el.dataset.slow === "first" ? 11 : -11, ease: "none", scrollTrigger: { trigger: el, start: el.dataset.slow === "first" ? "top top" : "top bottom", end: "bottom top", scrub: true } });
  for (const el of gsap.utils.toArray<HTMLElement>("[data-grow]")) gsap.fromTo(el, { clipPath: "inset(6% 9% 0% 9%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 25%", scrub: 0.4 }, clearProps: "" });
  for (const el of gsap.utils.toArray<HTMLElement>("[data-words]")) {
    // Whole words only: Arabic letters must stay joined.
    const words = el.textContent!.trim().split(/\s+/).map(w => { const s = document.createElement("span"); s.textContent = w; return s; }); el.replaceChildren(...words.flatMap((w, i) => (i ? [" ", w] : [w])));
    gsap.fromTo(words, { opacity: 0.28 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 52%", scrub: 0.4 } });
  }
  for (const el of gsap.utils.toArray<HTMLElement>("[data-line]")) { /* On a phone a 3D story stands above the steps, so they are read lower on the screen. */ const line = () => (el.closest(".story") && innerWidth < 1000 ? "74%" : "62%"); ScrollTrigger.create({ trigger: el, start: () => `top ${line()}`, end: () => `bottom ${line()}`, onUpdate: s => { el.style.setProperty("--read", String(s.progress)); const h = el.getBoundingClientRect(); for (const li of el.children) li.classList.toggle("read", li.getBoundingClientRect().top - h.top <= s.progress * h.height + 2); }, onLeave: () => { el.style.setProperty("--read", "1"); } }); }
  for (const el of gsap.utils.toArray<HTMLElement>("[data-bars]")) gsap.from(el.querySelectorAll("i"), { scaleX: 0, duration: 0.9, ease: "expo.out", stagger: 0.07, scrollTrigger: { trigger: el, start: "top 78%", once: true } });
});
