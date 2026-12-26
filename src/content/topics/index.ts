/** Which text, picture, form and neighbours belong to a topic page. */
import type { FormKind } from "../form";
import type { PhotoName } from "../../lib/images";
import type { Both, Page, Topic } from "../../lib/lang";
import { exporters, importers, projects, saudiExporters } from "./customers";
import { agents, brokers, carriers, partners, warehouses } from "./network";
import { air, customs, road, sea, shared, storage } from "./services";
import type { Text } from "./types";

interface Meta { text: Both<Text>; img: PhotoName; form: FormKind; next: Page[]; /** Which part of the picture to keep on a narrow screen. */ at?: string }
export const topics: Record<Topic, Meta> = {
  exporters: { text: exporters, img: "factory", form: "quote", next: ["sea-freight", "shared-containers", "customs-clearance"], at: "40%" },
  importers: { text: importers, img: "capital", form: "quote", next: ["shared-containers", "customs-clearance", "storage"], at: "60%" },
  "saudi-exporters": { text: saudiExporters, img: "plant", form: "quote", next: ["sea-freight", "shared-containers", "saudi-arabia"], at: "62%" },
  projects: { text: projects, img: "site", form: "project", next: ["road-freight", "storage", "air-freight"], at: "55%" },
  "sea-freight": { text: sea, img: "sea", form: "quote", next: ["shared-containers", "road-freight", "customs-clearance"], at: "45%" },
  "road-freight": { text: road, img: "road", form: "quote", next: ["sea-freight", "storage", "customs-clearance"], at: "62%" },
  "air-freight": { text: air, img: "air", form: "quote", next: ["sea-freight", "road-freight", "customs-clearance"], at: "60%" },
  "customs-clearance": { text: customs, img: "papers", form: "quote", next: ["storage", "sea-freight", "industries"], at: "55%" },
  storage: { text: storage, img: "hall", form: "quote", next: ["shared-containers", "road-freight", "projects"], at: "60%" },
  "shared-containers": { text: shared, img: "boxes", form: "quote", next: ["sea-freight", "storage", "customs-clearance"], at: "40%" },
  carriers: { text: carriers, img: "trucks", form: "carrier", next: ["warehouses", "agents", "platform"], at: "62%" },
  warehouses: { text: warehouses, img: "docks", form: "warehouse", next: ["carriers", "agents", "platform"], at: "60%" },
  agents: { text: agents, img: "quay", form: "agent", next: ["customs-brokers", "carriers", "platform"], at: "40%" },
  "customs-brokers": { text: brokers, img: "sign", form: "broker", next: ["agents", "warehouses", "platform"], at: "55%" },
  partners: { text: partners, img: "yard", form: "partner", next: ["saudi-arabia", "platform", "about"], at: "50%" },
};
