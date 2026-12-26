/** The photos, with who made them. How to add one is in docs/guide.md. */
import type { ImageMetadata } from "astro";
const files = import.meta.glob<{ default: ImageMetadata }>("../assets/photos/*.webp", { eager: true });
/** The maker of each photo. `turns` marks a photo that may be mirrored behind an Arabic title: no words, no place that people know. */
export const PHOTOS = {
  port: { by: "william william", turns: true }, sea: { by: "Venti Views", turns: true }, quay: { by: "Daniel Miksha", turns: true }, yard: { by: "CHUTTERSNAP", turns: true }, gate: { by: "Haris Illahi" },
  road: { by: "Artem Balashevsky", turns: true }, polder: { by: "Sven Brandsma" }, trucks: { by: "Marcin Jozwiak", turns: true }, air: { by: "Peaky_82", turns: true }, landing: { by: "John McArthur" },
  hall: { by: "CHUTTERSNAP", turns: true }, floor: { by: "Adrian Sulyok" }, docks: { by: "Hannes Egler" }, boxes: { by: "Guilherme Mendes", turns: true }, papers: { by: "Wesley Tingey" }, sign: { by: "Scott Graham", turns: true },
  city: { by: "سيف الظاهر" }, capital: { by: "ekrem osmanoglu" }, riyadh: { by: "Tati Odintsova" }, site: { by: "Artem Labunsky", turns: true }, steel: { by: "Declan Sun" }, factory: { by: "Simon Kadula", turns: true }, machinery: { by: "Homa Appliances" }, plant: { by: "Red Shuheart", turns: true },
  fruit: { by: "Zoshua Colah" }, pharmacy: { by: "Árpád Czapp" }, parcels: { by: "Rohit Choudhari" }, rotterdam: { by: "Copernicus" }, jeddah: { by: "Copernicus" },
} satisfies Record<string, { by: string; turns?: boolean }>;
export type PhotoName = keyof typeof PHOTOS;
export const photo = (name: PhotoName) => files[`../assets/photos/${name}.webp`].default;
/** The makers on Unsplash, each once. The photos from space have a line of their own. */
export const makers = [...new Set(Object.values(PHOTOS).map(p => p.by))].filter(x => x !== "Copernicus").sort((a, b) => a.localeCompare(b));
