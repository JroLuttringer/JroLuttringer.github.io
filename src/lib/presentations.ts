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

// UTC so that the displayed day does not depend on the visitor's time zone
export const formatDate = (dateString: string): string =>
  new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
