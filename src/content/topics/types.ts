import type { SideName } from "../../lib/draw/side";
import type { Box } from "../../lib/load";
import type { DrawingName } from "../../components/Drawing.astro"; import type { Way } from "../../components/NetPlan.astro";
import type { PhotoName } from "../../lib/images";
import type { Place } from "../common";
import type { StepFlag } from "../flags";
import type { Party } from "../plan";
type Pair = [string, string];
/** The parts of a topic page, in the order in which they stand on the page. */
export type Block =
  | { is: "points"; h: string; p?: string; list: Pair[] }
  | { is: "steps"; h: string; p?: string; /** The flag of a step is only for the step of the shipment that it stands for (src/content/flags.ts). */ list: [string, string, StepFlag?][]; img?: PhotoName; /** A blueprint in place of the picture. */ drawing?: DrawingName; /** A 3D story that follows the steps, in place of the picture. */ scene?: "storage" | "building" }
  | { is: "split"; h: string; p: string; list?: string[]; img?: PhotoName; /** A blueprint in place of the picture. */ drawing?: DrawingName; shot?: "price" | "carrier" | "map" | "shipment"; alt?: string; /** The boxes in 3D that show what an airline charges for, in place of the picture. */ scene?: "air" }
  /** A piece of the network as a plan. `done` ways are yellow and solid. */
  | { is: "net"; h: string; p: string; alt: string; stops: Place[]; ways: Way[]; shape?: number; sides?: Partial<Record<Place, "up" | "down" | "east" | "west">> }
  | { is: "papers"; h: string; p: string; list: [name: string, what: string, who: string][] }
  | { /** The six steps with their flags, and what this kind of company does in each. */ is: "part"; who: Party; h: string; p: string }
  | { is: "sees"; h: string; p?: string; see: string; hide: string; seeList: string[]; hideList: string[] }
  | { is: "table"; h: string; p?: string; head: string[]; rows: string[][] }
  | { is: "faq"; list: Pair[] }
  /** Containers (13 metres wide) or trucks (17), drawn from the side at one scale. */
  | { is: "scale"; h: string; p?: string; long: 13 | 17; rows: { draw: SideName; name: string; text: string; facts?: Pair[] }[] }
  /** The floor of a shared container, with `count` places of your own. */
  | { is: "share"; h: string; p: string; count: number; yours: string; others: string; doors: string }
  /** Three papers, of which the last has one line that is wrong. */
  | { is: "compare"; h: string; p: string; example: string; papers: [string, string, string]; rows: { name: string; says: string; wrong?: string }[]; wrong: string; right: string; fix: string }
  /** Days in a warehouse. */
  | { is: "days"; h: string; p: string; day: string; free: Pair; ask: Pair; paid: Pair; out: Pair; note: string }
  /** A plan of twelve parts, read from the last one back. The first row is the last day. */
  | { is: "back"; h: string; p: string; rows: { name: string; text: string; from: number; to: number; flag?: StepFlag }[]; note: string }
  /** What an airline counts for your own boxes, with the texts of content/weigh.ts. */
  | { is: "weigh" }
  | { is: "load"; first?: Box; count?: number } | { is: "routes" } | { is: "terms" } | { is: "journey" };
export type Text = { nav: string; short: string; title: string; h1: string; lead: string; blocks: Block[]; formH: string; formP: string };
