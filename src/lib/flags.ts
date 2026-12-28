/** The shapes of the signal flags on a square of 48, in our own colours: blue is our dark green, red is mint, yellow is our yellow. The patterns are the official ones. */
const G = "#00463c", W = "#fff", R = "#8fe0c8", Y = "#ffe600", box = (x: number, y: number, w: number, h: number, c: string) => `<path fill="${c}" d="M${x} ${y}h${w}v${h}h${-w}z"/>`;
const bars = (c: string[], up = false) => c.map((k, i) => up ? box((i * 48) / c.length, 0, 48 / c.length, 48, k) : box(0, (i * 48) / c.length, 48, 48 / c.length, k)).join("");
export const SHAPES = {
  A: box(0, 0, 24, 48, W) + `<path fill="${G}" d="M24 0H48L36 24L48 48H24Z"/>`,
  C: bars([G, W, R, W, G]), D: bars([Y, G, G, Y]), E: bars([G, R]), G: bars([Y, G, Y, G, Y, G], true), H: bars([W, R], true), K: bars([Y, G], true),
  M: box(0, 0, 48, 48, G) + `<path stroke="${W}" stroke-width="9" d="M0 0L48 48M48 0L0 48"/>`,
  N: Array.from({ length: 16 }, (_, i) => box((i % 4) * 12, (i >> 2) * 12, 12, 12, (i + (i >> 2)) % 2 ? W : G)).join(""),
  O: box(0, 0, 48, 48, R) + `<path fill="${Y}" d="M0 0L48 48H0Z"/>`, P: box(0, 0, 48, 48, G) + box(15, 15, 18, 18, W), Q: box(0, 0, 48, 48, Y),
  R: box(0, 0, 48, 48, R) + box(19, 0, 10, 48, Y) + box(0, 19, 48, 10, Y), S: box(0, 0, 48, 48, W) + box(15, 15, 18, 18, G),
} as const;
export type Letter = keyof typeof SHAPES;
