// The content of the site, from the files of data/. Publications and students have their own file.
import aboutFile from "../../data/about.yaml";
import awardsFile from "../../data/awards.yaml";
import coursesFile from "../../data/courses.yaml";
import presentationsFile from "../../data/presentations.yaml";
import projectsFile from "../../data/projects.yaml";
import quotesFile from "../../data/quotes.yaml";
import toolsFile from "../../data/tools.yaml";

export type Line = { when: string | number; title: string; text: string };
export const about: { experience: Line[]; education: Line[]; community: Line[] } = aboutFile;

export type Award = { year: number; title: string; work: string; note: string };
export const awards: Award[] = awardsFile.awards;

export type Course = {
  title: string;
  level: string;
  duration: string; // "2023 - Present"
  volume?: string;
  description: string;
  role: string;
  materials?: string;
};
export const courses: { currentCourses: Course[]; previousCourses: Course[]; terSubjects: string[] } = coursesFile;

export type Presentation = {
  title: string;
  date: string; // "2024-01-31"
  venue: string;
  description: string;
  slides: string;
};
export const presentations: Presentation[] = [...presentationsFile.scientific, ...presentationsFile.misc];

export type Project = {
  acronym: string;
  name: string; // its capital letters spell the acronym
  role: string;
  lead: boolean;
  funding: string;
  grant: string;
  description: string;
  duration: string; // "2024 - 2028"
  coordinator: string;
  website: string;
  slides: string;
};
export const projects: Project[] = projectsFile.projects;

export const quotes: { text: string; signature: string }[] = quotesFile.quotes;

export type ToolAction = { label: string; href: string };
export type Tool = {
  title: string;
  useful?: boolean; // false for "Some less useful"
  description: string;
  image: string;
  primaryAction: ToolAction;
  secondaryActions?: ToolAction[];
};
export const tools: Tool[] = toolsFile.tools;
