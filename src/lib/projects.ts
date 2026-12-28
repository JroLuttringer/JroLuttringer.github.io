import yaml from "js-yaml";
import raw from "../../data/projects.yaml?raw"; // Vite raw import

export type Project = {
  acronym: string;
  name: string;
  role: string;
  lead: boolean;
  funding: string;
  grant: string;
  summary: string;
  description: string;
  duration: string;
  coordinator: string;
  website: string;
  slides: string;
};

export const projects = (yaml.load(raw) as { projects: Project[] }).projects;
