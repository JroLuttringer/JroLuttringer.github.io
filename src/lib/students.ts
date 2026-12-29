import file from "../../data/mentoring.yaml";

type Supervision = {
  title: string;
  name: string;
  year: string | number; // "2025-2028"
  ongoing: boolean;
  description: string;
};

export type Student = {
  name: string;
  current: boolean;
  /** Everything they did here, latest first. */
  steps: (Supervision & { level: string })[];
};

const at = (level: string, supervisions: Supervision[] = []) => supervisions.map((step) => ({ ...step, level }));
const steps = [
  ...at("PhD", file.phdStudents),
  ...at("Master 2", file.master2Students),
  ...at("Master 1", file.master1Students),
];

/** Someone often starts with a Master's project and comes back for a PhD: they are listed once, with all their steps. */
export const students: Student[] = Array.from(new Set(steps.map((step) => step.name)), (name) => {
  const own = steps.filter((step) => step.name === name);
  return { name, current: own.some((step) => step.ongoing), steps: own };
});
