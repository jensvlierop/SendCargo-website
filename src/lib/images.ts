/** The photos, with who made them. How to add one is in docs/guide.md. */
import type { ImageMetadata } from "astro";
const files = import.meta.glob<{ default: ImageMetadata }>("../assets/photos/*.webp", { eager: true });
interface One { by: string; /** How clear the photo may be behind white words, from `python art/veil.py`. */ veil: number; /** It may be mirrored on an Arabic page: no words, no place that people know. */ turns?: boolean }
export const PHOTOS = {
  tugs: { by: "william william", veil: 0.54, turns: true },
  lifted: { by: "Rook of Arts", veil: 0.4, turns: true },
  ship: { by: "Venti Views", veil: 0.62, turns: true },
  truck: { by: "Vitalii Onyshchuk", veil: 0.52, turns: true },
  plane: { by: "Josue Isai Ramos Figueroa", veil: 0.46, turns: true },
  racks: { by: "AFINIS Group", veil: 0.4, turns: true },
  crane: { by: "Heye Jensen", veil: 0.58, turns: true },
  desert: { by: "tahir khan", veil: 0.42, turns: true },
  factory: { by: "Simon Kadula", veil: 0.42, turns: true },
  docks: { by: "Hannes Egler", veil: 0.42 },
  night: { by: "سيف الظاهر", veil: 0.86 },
  riyadh: { by: "Tati Odintsova", veil: 0.54 },
  plant: { by: "Red Shuheart", veil: 0.44, turns: true },
  boxes: { by: "Guilherme Mendes", veil: 0.48, turns: true },
  machinery: { by: "Homa Appliances", veil: 0.46, turns: true },
  trucks: { by: "Marcin Jozwiak", veil: 0.42, turns: true },
  sign: { by: "Scott Graham", veil: 0.4, turns: true },
  hall: { by: "CHUTTERSNAP", veil: 0.5, turns: true },
  papers: { by: "Wesley Tingey", veil: 0.4, turns: true },
  parcels: { by: "Rohit Choudhari", veil: 0.56, turns: true },
  landing: { by: "John McArthur", veil: 0.38 },
  air: { by: "Peaky_82", veil: 0.4 },
  road: { by: "Artem Balashevsky", veil: 0.44, turns: true },
  polder: { by: "Sven Brandsma", veil: 0.44 },
  floor: { by: "Adrian Sulyok", veil: 0.44 },
  steel: { by: "Declan Sun", veil: 0.44, turns: true },
  pharmacy: { by: "Árpád Czapp", veil: 0.44 },
  fruit: { by: "Zoshua Colah", veil: 0.6 },
  quay: { by: "Daniel Miksha", veil: 0.54 },
  site: { by: "Artem Labunsky", veil: 0.46, turns: true },
  capital: { by: "ekrem osmanoglu", veil: 0.5 },
  rotterdam: { by: "Copernicus", veil: 0.5 },
  jeddah: { by: "Copernicus", veil: 0.6 },
  harbor: { by: "Olga Subach", veil: 0.36 },
  horizon: { by: "Kevin Schmid", veil: 0.58, turns: true },
  forklift: { by: "Pickawood", veil: 0.52, turns: true },
  empty: { by: "Craftsman Concrete Floors", veil: 0.4, turns: true },
  aerial: { by: "Datingscout", veil: 0.46 },
  wide: { by: "Diego Jimenez", veil: 0.58, turns: true },
  reach: { by: "Homa Appliances", veil: 0.48, turns: true },
  tower: { by: "Mayer Tawfik", veil: 0.44, turns: true },
} satisfies Record<string, One>;
export type PhotoName = keyof typeof PHOTOS;
export const photo = (name: PhotoName) => files[`../assets/photos/${name}.webp`].default;
/** The makers on Unsplash, each once. The photos from space have a line of their own. */
export const makers = [...new Set(Object.values(PHOTOS).map(p => p.by))].filter(x => x !== "Copernicus").sort((a, b) => a.localeCompare(b));
