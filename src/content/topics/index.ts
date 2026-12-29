/** Which text, picture and form belong to a topic page. */
import type { FormKind } from "../form";
import type { PhotoName } from "../../lib/images";
import type { Both, Topic } from "../../lib/lang";
import { exporters, importers, projects, saudiExporters } from "./customers";
import { agents, brokers, carriers, partners, warehouses } from "./network";
import { air, customs, road, sea, shared, storage } from "./services";
import type { Text } from "./types";

interface Meta { text: Both<Text>; /** The photo of the opening and of the links to the page. */ img: PhotoName; /** Which part of it to keep on a narrow screen. */ at: string; /** The photo behind the form. */ end: PhotoName; form: FormKind }
export const topics: Record<Topic, Meta> = {
  exporters: { text: exporters, img: "factory", at: "45%", end: "tugs", form: "quote" },
  importers: { text: importers, img: "capital", at: "42%", end: "docks", form: "quote" },
  "saudi-exporters": { text: saudiExporters, img: "plant", at: "60%", end: "wide", form: "quote" },
  projects: { text: projects, img: "crane", at: "62%", end: "site", form: "project" },
  "sea-freight": { text: sea, img: "ship", at: "60%", end: "harbor", form: "quote" },
  "road-freight": { text: road, img: "truck", at: "42%", end: "trucks", form: "quote" },
  "air-freight": { text: air, img: "plane", at: "52%", end: "air", form: "quote" },
  "customs-clearance": { text: customs, img: "papers", at: "40%", end: "quay", form: "quote" },
  storage: { text: storage, img: "racks", at: "60%", end: "hall", form: "quote" },
  "shared-containers": { text: shared, img: "parcels", at: "50%", end: "ship", form: "quote" },
  carriers: { text: carriers, img: "trucks", at: "55%", end: "truck", form: "carrier" },
  warehouses: { text: warehouses, img: "docks", at: "50%", end: "empty", form: "warehouse" },
  agents: { text: agents, img: "quay", at: "30%", end: "wide", form: "agent" },
  "customs-brokers": { text: brokers, img: "sign", at: "50%", end: "papers", form: "broker" },
  partners: { text: partners, img: "aerial", at: "42%", end: "night", form: "partner" },
};
