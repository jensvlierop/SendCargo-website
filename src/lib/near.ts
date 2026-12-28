/** Runs something once, just before an element comes into view, so that heavy parts load only for somebody who gets there. */
export const near = (el: Element, run: () => void) => new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { o.disconnect(); run(); } }, { rootMargin: "60% 0px" }).observe(el);
