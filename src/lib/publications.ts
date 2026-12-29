import yaml from "js-yaml";
import raw from "../../data/publications.yaml?raw"; // Vite raw import
import { slug } from "./text";

const publications = yaml.load(raw) as Record<string, any[]>;

// Order of the types within a year. Each has a colour in routes/publications.css.
export const allTypes = [
  { id: "journals", label: "Journal", plural: "Journals" },
  { id: "conferences", label: "Conference", plural: "Conferences" },
  { id: "national_conferences", label: "National conference", plural: "National conferences" },
  { id: "workshops", label: "Workshop", plural: "Workshops" },
  { id: "preprints", label: "Preprint", plural: "Preprints" },
  { id: "thesis", label: "Thesis", plural: "Theses" },
] as const;

export type PublicationType = (typeof allTypes)[number];

export type Publication = {
  id: string;
  type: PublicationType;
  title: string;
  year: number;
  venue: string;
  editor?: string;
  authors: string[];
  awards?: string[];
  links: Record<string, string>;
};

export const allPublications: Publication[] = allTypes.flatMap((type) =>
  (publications[type.id] ?? []).map((pub) => ({
    ...pub,
    id: slug(pub.title),
    type,
    authors: pub.authors ?? [],
    links: pub.links ?? {},
  })),
);
