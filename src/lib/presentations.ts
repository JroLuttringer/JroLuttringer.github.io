import yaml from "js-yaml";
import raw from "../../data/presentations.yaml?raw"; // Vite raw import

export interface Presentation {
  title: string;
  date: string; // ISO date, e.g. "2024-01-31"
  venue: string;
  description: string;
  slides: string;
}

export interface PresentationsData {
  scientific: Presentation[];
  misc: Presentation[];
}

export const presentations = yaml.load(raw) as PresentationsData;

// "2024-01-31" -> "January 2024". UTC so that it does not depend on the visitor's time zone.
export const formatMonth = (date: string): string =>
  new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", timeZone: "UTC" });
