import yaml from "js-yaml";
import rawAbout from "../../data/about.yaml?raw"; // Vite raw import
import rawAwards from "../../data/awards.yaml?raw";

export type Line = { when: string | number; title: string; text: string };
export type Award = { year: number; title: string; work: string; note: string };

export const about = yaml.load(rawAbout) as { experience: Line[]; education: Line[]; community: Line[] };
export const awards = (yaml.load(rawAwards) as { awards: Award[] }).awards;
