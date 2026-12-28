import yaml from "js-yaml";
import raw from "../../data/publications.yaml?raw"; // Vite raw import

const publications = yaml.load(raw) as Record<string, any[]>;

// Order of the types within a year. Each has a --color-pub-<id> in app.css.
export const allTypes = [
  { id: "journals", label: "Journal", plural: "Journals" },
  { id: "conferences", label: "International conference", plural: "International conferences" },
  { id: "national_conferences", label: "National conference", plural: "National conferences" },
  { id: "workshops", label: "Workshop", plural: "Workshops" },
  { id: "preprints", label: "Preprint", plural: "Preprints" },
  { id: "thesis", label: "Thesis", plural: "Theses" },
] as const;

export type PublicationType = (typeof allTypes)[number];

export type Publication = {
  id: string;
  home?: "choose" | "recover" | "reveal"; // research question it illustrates on the home page
  type: PublicationType;
  title: string;
  year: number;
  venue: string;
  editor?: string;
  authors: string[];
  awards?: string[];
  links: Record<string, string>;
};

// "TNT, Watch me Explode..." -> "tnt-watch-me-explode...": the anchor of a publication
const slug = (title: string) =>
  title
    .normalize("NFD")
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .split("-")
    .filter(Boolean)
    .slice(0, 8)
    .join("-");

export const allPublications: Publication[] = allTypes.flatMap((type) =>
  (publications[type.id] ?? []).map((pub) => ({
    ...pub,
    id: slug(pub.title),
    type,
    authors: pub.authors ?? [],
    links: pub.links ?? {},
  })),
);
