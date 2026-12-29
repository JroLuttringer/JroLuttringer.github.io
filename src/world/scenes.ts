import { groundAt } from "./camera";
import type { PageId, Variant, View } from "./views";

// What stands on the planet, page by page. To move something, change its x: it stays on the ground.
// The home page has its own drawings, in home/. The blocks of the publications are in PublicationChart.tsx

/** An object of objects/, standing at x. */
type Item = {
  object: string;
  x: number;
  scale: number;
  /** Off the ground, in the units of the object, and pointed at the second sun. */
  aimedFrom?: number;
};

/** A link on the ground under the drawing, its middle at x. */
type Signpost = { text: string; href: string; x: number };

type Hill = { x: number; y: number; width: number };

type Scene = {
  items: Item[];
  signposts?: Signpost[];
  /** Far hills, with a fire on each summit. */
  hills?: Hill[];
  /** Buried cables, as an SVG path. */
  cables?: { path: (view: View) => string; width: number };
};

type OtherPage = Exclude<PageId, "home" | "publications">;

/** A cable that goes into the ground at x = a and comes out at x = b. */
const buried = (view: View, a: number, b: number, depth: number) => {
  const half = (a + b) / 2;
  const [start, end] = [groundAt(view, a).y, groundAt(view, b).y];
  const bottom = groundAt(view, half).y + depth;
  return [
    `M${a} ${start}`,
    `C${a} ${start + depth * 1.25} ${a + depth * 0.3} ${bottom} ${half} ${bottom}`,
    `S${b} ${end + depth * 1.25} ${b} ${end}`,
  ].join("");
};

/** The two routers of the Research page are linked together, to a student's laptop and to the tower. */
const researchCables =
  (sleeping: number, awake: number, routerScale: number, student: number, studentScale: number, tower: number) =>
  (view: View) => {
    const k = routerScale;
    const ground = groundAt(view, student).y;
    const up = student - 25 * studentScale; // where the cable comes up to the laptop
    const laptop = student - 15 * studentScale;
    return [
      buried(view, sleeping + 4 * k, awake - 5 * k, 9 * k),
      buried(view, awake + 5 * k, up, 8 * k),
      `V${ground - 15 * studentScale}`,
      `Q${up} ${ground - 21 * studentScale} ${laptop} ${ground - 20 * studentScale}`,
      buried(view, awake - 4 * k, tower, 17 * k),
    ].join("");
  };

export const SCENES: Record<OtherPage, Record<Variant, Scene>> = {
  research: {
    desk: {
      hills: [
        { x: 455, y: 276, width: 62 },
        { x: 985, y: 268, width: 70 },
        { x: 1150, y: 236, width: 96 },
        { x: 1262, y: 262, width: 84 },
      ],
      cables: { path: researchCables(516, 572, 1.5, 712, 1.5, 900), width: 2 },
      items: [
        { object: "router-asleep", x: 516, scale: 1.5 },
        { object: "router-on", x: 572, scale: 1.5 },
        { object: "student-laptop", x: 712, scale: 1.5 },
        { object: "chappe-tower", x: 900, scale: 1.06 },
        { object: "flag", x: 1056, scale: 1.1 },
      ],
      signposts: [
        { text: "Projects", href: "/research#projects", x: 544 },
        { text: "Supervised students", href: "/research#students", x: 712 },
        { text: "Presentations", href: "/research#presentations", x: 900 },
        { text: "Awards", href: "/research#awards", x: 1075 },
      ],
    },
    phone: {
      hills: [
        { x: 14, y: 232, width: 34 },
        { x: 290, y: 226, width: 30 },
        { x: 382, y: 216, width: 44 },
      ],
      cables: { path: researchCables(44, 76, 0.88, 150, 0.9, 244), width: 1.2 },
      items: [
        { object: "router-asleep", x: 44, scale: 0.88 },
        { object: "router-on", x: 76, scale: 0.88 },
        { object: "student-laptop", x: 150, scale: 0.9 },
        { object: "chappe-tower", x: 244, scale: 0.58 },
        { object: "flag", x: 332, scale: 0.64 },
      ],
      signposts: [
        { text: "Projects", href: "/research#projects", x: 60 },
        { text: "Students", href: "/research#students", x: 150 },
        { text: "Presentations", href: "/research#presentations", x: 244 },
        { text: "Awards", href: "/research#awards", x: 342 },
      ],
    },
  },

  teaching: {
    desk: {
      items: [
        { object: "board", x: 556, scale: 1.75 },
        { object: "teacher", x: 672, scale: 1.75 },
        { object: "student-hand-up", x: 836, scale: 1.75 },
        { object: "student-asleep", x: 1050, scale: 1.75 },
      ],
      signposts: [
        { text: "Courses and materials", href: "/teaching#courses", x: 612 },
        { text: "TER subjects", href: "/teaching#ter", x: 846 },
        { text: "Past courses", href: "/teaching#past", x: 1054 },
      ],
    },
    phone: {
      items: [
        { object: "board", x: 52, scale: 1 },
        { object: "teacher", x: 118, scale: 1 },
        { object: "student-hand-up", x: 212, scale: 1 },
        { object: "student-asleep", x: 310, scale: 1 },
      ],
      signposts: [
        { text: "Courses", href: "/teaching#courses", x: 80 },
        { text: "TER subjects", href: "/teaching#ter", x: 210 },
        { text: "Past courses", href: "/teaching#past", x: 318 },
      ],
    },
  },

  tools: {
    desk: {
      items: [
        { object: "router-repaired", x: 656, scale: 1.75 },
        { object: "repairing", x: 548, scale: 1.75 },
        { object: "router-watered", x: 1009, scale: 1.75 },
        { object: "watering", x: 900, scale: 1.75 },
      ],
      signposts: [
        { text: "Some useful", href: "/tools#useful", x: 604 },
        { text: "Some less useful", href: "/tools#less-useful", x: 962 },
      ],
    },
    phone: {
      items: [
        { object: "router-repaired", x: 118, scale: 1 },
        { object: "repairing", x: 56, scale: 1 },
        { object: "router-watered", x: 294, scale: 1 },
        { object: "watering", x: 232, scale: 1 },
      ],
      signposts: [
        { text: "Some useful", href: "/tools#useful", x: 86 },
        { text: "Some less useful", href: "/tools#less-useful", x: 270 },
      ],
    },
  },

  about: {
    desk: {
      items: [
        { object: "amplifier", x: 576, scale: 2.1 },
        { object: "guitarist", x: 656, scale: 2.1 },
        { object: "campfire", x: 752, scale: 2.1 },
        { object: "telescope-stand", x: 905, scale: 2.1 },
        { object: "telescope-tube", x: 905, scale: 2.1, aimedFrom: 45 },
      ],
    },
    phone: {
      items: [
        { object: "amplifier", x: 92, scale: 1.2 },
        { object: "guitarist", x: 138, scale: 1.2 },
        { object: "campfire", x: 194, scale: 1.2 },
        { object: "telescope-stand", x: 284, scale: 1.2 },
        { object: "telescope-tube", x: 284, scale: 1.2, aimedFrom: 45 },
      ],
    },
  },

  lost: {
    desk: {
      items: [
        { object: "wanderer", x: 800, scale: 2 },
        { object: "street-lamp", x: 905, scale: 2 },
      ],
      signposts: [{ text: "Back to the home page", href: "/", x: 862 }],
    },
    phone: {
      items: [
        { object: "wanderer", x: 214, scale: 0.92 },
        { object: "street-lamp", x: 260, scale: 0.92 },
      ],
      signposts: [{ text: "Back to the home page", href: "/", x: 240 }],
    },
  },
};
