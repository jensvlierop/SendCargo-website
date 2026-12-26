/** The drawn pictures. They are made by the scripts in `art`, see docs/guide.md. */
import type { ImageMetadata } from "astro";
const files = import.meta.glob<{ default: ImageMetadata }>("../assets/scenes/*.webp", { eager: true }), models = import.meta.glob<{ default: ImageMetadata }>("../assets/models/*.webp", { eager: true });
export type ImageName = "port" | "sea" | "road" | "air" | "hall" | "customs" | "city" | "shared" | "yard" | "europe" | "plant" | "site";
export type ModelName = "sea" | "road" | "air" | "customs" | "storage" | "shared" | "machinery" | "chemicals" | "food" | "construction" | "health" | "retail";
export const scene = (name: ImageName) => files[`../assets/scenes/${name}.webp`].default;
export const model = (name: ModelName) => models[`../assets/models/${name}.webp`].default;
