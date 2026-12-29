import type { Box } from "../../lib/load";
import type { PhotoName } from "../../lib/images";
import type { Story } from "../../lib/scenes/container";
type Pair = [string, string];
/** The parts of a topic page, in the order in which they stand on the page. At most four, of which one is something to play with (papers, load, routes or terms). */
export type Block =
  | { is: "points"; h: string; p?: string; list: Pair[]; /** A photo beside them. */ img?: PhotoName; at?: string }
  | { is: "steps"; h: string; p?: string; list: Pair[]; /** A photo for each step. */ imgs?: PhotoName[]; /** A 3D story that follows the steps, in place of the photos. */ scene?: "storage" | "building" | Story }
  | { is: "split"; h: string; p: string; list?: string[]; img: PhotoName; alt?: string; /** The boxes in 3D that show what an airline charges for, in place of the picture. */ scene?: "air" }
  | { is: "papers"; h: string; p: string; list: [name: string, what: string, who: string][] }
  | { is: "faq"; list: Pair[] }
  | { is: "load"; first?: Box; count?: number } | { is: "routes" } | { is: "terms" };
export type Text = { nav: string; short: string; title: string; h1: string; lead: string; blocks: Block[]; formH: string; formP: string };
