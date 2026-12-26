/** Where everything is during the journey, for a share from 0 to 1. Metres, in the scene of art/journey.py: x to the right, y away from the viewer, z up. */
export const SCENE = { long: 640, high: 86, top: 52, tilt: (58 * Math.PI) / 180 };
/** Size of each loose piece in metres, and where its own zero point lies in the picture. */
export const PIECES = { rig: { w: 24, h: 10, x: 11, y: 6 }, load: { w: 14, h: 6, x: 7, y: 4 }, feeder: { w: 84, h: 44, x: 42, y: 26 }, wake: { w: 140, h: 44, x: 92, y: 26 } } as const;
/** Parts of the scene that hang over the road and the water: the cranes in Europe, and the cranes and the customs roof in Saudi Arabia. They lie above everything that moves. */
export const OVER = [{ x: 83, w: 90 }, { x: 448, w: 104 }] as const;
/** The share at which each chapter starts. */
export const CHAPTERS = [0, 0.17, 0.31, 0.585, 0.72, 0.87];
type Point = [x: number, y: number, z: number];
const ROAD = -4, SEA = -20, SLOT: Point = [-17.5, -5.24, 8.2], ON_TRUCK: Point = [-1.2, 0, 1.4];
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
/** Goes through the points of `way`, each with the share at which it is reached. */
const along = (p: number, way: [number, number][]) => { let i = 0; while (i < way.length - 2 && p > way[i + 1][0]) i++; const [a, from] = way[i], [b, to] = way[i + 1]; return from + (to - from) * ease(Math.min(1, Math.max(0, (p - a) / (b - a)))); };
const plus = (a: Point, b: Point): Point => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
/** A crane lifts from a, moves over and lowers to b. */
const lift = (t: number, a: Point, b: Point): Point => { const up = along(t, [[0, a[2]], [0.38, 21], [0.62, 21], [1, b[2]]]), over = along(t, [[0.3, 0], [0.72, 1]]); return [a[0] + (b[0] - a[0]) * over, a[1] + (b[1] - a[1]) * over, up]; };
export function journeyAt(p: number) {
  const first: Point = [along(p, [[0, 58], [0.16, 105.2]]), ROAD, 0.2], ship: Point = [along(p, [[0.31, 121.5], [0.58, 483.5]]), SEA, 0], second: Point = [along(p, [[0.72, 467.2], [0.79, 542], [0.86, 542], [1, 583]]), ROAD, 0.2];
  const slot = plus(ship, SLOT), load = p < 0.18 ? plus(first, ON_TRUCK) : p < 0.3 ? lift((p - 0.18) / 0.12, plus(first, ON_TRUCK), slot) : p < 0.6 ? slot : p < 0.71 ? lift((p - 0.6) / 0.11, slot, plus(second, ON_TRUCK)) : plus(second, ON_TRUCK);
  let chapter = 0; CHAPTERS.forEach((c, i) => { if (p >= c) chapter = i; });
  const speed = Math.min(1, Math.max(0, Math.min((p - 0.33) / 0.05, (0.56 - p) / 0.05)));
  return { speed, first, ship, second, load, chapter };
}
/** From a point in the scene to a place in the picture, in metres from the top left. */
export const onScreen = ([x, y, z]: Point) => ({ x, y: SCENE.top - (y * Math.sin(SCENE.tilt) + z * Math.cos(SCENE.tilt)) });
