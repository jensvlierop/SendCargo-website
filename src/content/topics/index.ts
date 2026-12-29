/** Which text, picture and form belong to a topic page. */
import type { FormKind } from "../form";
import type { PhotoName } from "../../lib/images";
import type { Both, Topic } from "../../lib/lang";
import { exporters, importers, projects, saudiExporters } from "./customers";
import { agents, brokers, carriers, partners, warehouses } from "./network";
import { air, customs, road, sea, shared, storage } from "./services";
import type { Text } from "./types";

interface Meta { text: Both<Text>; img: PhotoName; form: FormKind; /** Which part of the picture to keep on a narrow screen. */ at?: string }
export const topics: Record<Topic, Meta> = {
  exporters: { text: exporters, img: "factory", form: "quote", at: "40%" },
  importers: { text: importers, img: "capital", form: "quote", at: "60%" },
  "saudi-exporters": { text: saudiExporters, img: "plant", form: "quote", at: "62%" },
  projects: { text: projects, img: "site", form: "project", at: "55%" },
  "sea-freight": { text: sea, img: "sea", form: "quote", at: "45%" },
  "road-freight": { text: road, img: "road", form: "quote", at: "62%" },
  "air-freight": { text: air, img: "air", form: "quote", at: "60%" },
  "customs-clearance": { text: customs, img: "papers", form: "quote", at: "55%" },
  storage: { text: storage, img: "hall", form: "quote", at: "60%" },
  "shared-containers": { text: shared, img: "boxes", form: "quote", at: "40%" },
  carriers: { text: carriers, img: "trucks", form: "carrier", at: "62%" },
  warehouses: { text: warehouses, img: "docks", form: "warehouse", at: "60%" },
  agents: { text: agents, img: "quay", form: "agent", at: "40%" },
  "customs-brokers": { text: brokers, img: "sign", form: "broker", at: "55%" },
  partners: { text: partners, img: "yard", form: "partner", at: "50%" },
};
