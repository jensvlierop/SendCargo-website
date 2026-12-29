/** All stories that go with steps, each loaded only when a page needs it. */
import type { DirectionalLight, Scene } from "three";
import type { Story } from "./container"; import type { Pose } from "./show"; import type { World } from "./world";
export type StoryName = Story | World | "storage" | "building";
type Build = (scene: Scene, sun: DirectionalLight, phone: boolean) => Pose;
const box = (name: Story) => () => import("./container").then(m => m.container(name)), world = (name: World) => () => import("./world").then(m => m.WORLDS[name]);
export const STORIES: Record<StoryName, () => Promise<Build>> = {
  journey: box("journey"), check: box("check"), file: box("file"), lift: box("lift"), grow: box("grow"), plan: box("plan"), tank: box("tank"),
  truck: world("truck"), order: world("order"), dock: world("dock"), yard: world("yard"),
  storage: () => import("./storage").then(m => m.storage), building: () => import("./building").then(m => m.building),
};
