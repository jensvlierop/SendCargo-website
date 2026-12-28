import type { PhotoName } from "../../lib/images";
import type { Party } from "../plan";
type Pair = [string, string];
/** The parts of a topic page, in the order in which they stand on the page. */
export type Block =
  | { is: "points"; h: string; p?: string; list: Pair[] }
  | { is: "steps"; h: string; p?: string; list: Pair[]; img: PhotoName; /** A 3D story that follows the steps, in place of the picture. */ scene?: "storage" | "building" }
  | { is: "split"; h: string; p: string; list?: string[]; img?: PhotoName; shot?: "price" | "carrier" | "map" | "shipment"; alt?: string; /** The boxes in 3D that show what an airline charges for, in place of the picture. */ scene?: "air" }
  | { is: "papers"; h: string; p: string; list: [name: string, what: string, who: string][] }
  | { /** The six steps with their flags, and what this kind of company does in each. */ is: "part"; who: Party; h: string; p: string }
  | { is: "sees"; h: string; p?: string; see: string; hide: string; seeList: string[]; hideList: string[] }
  | { is: "table"; h: string; p?: string; head: string[]; rows: string[][] }
  | { is: "faq"; list: Pair[] }
  | { is: "load" } | { is: "routes" } | { is: "terms" } | { is: "journey" };
export type Text = { nav: string; short: string; title: string; h1: string; lead: string; blocks: Block[]; formH: string; formP: string };
