// The whole site stands on one small planet. Each page has its own spot on it, and a view:
// where the planet, the suns and the moon are when a visitor looks at that spot.

export type PageId = "home" | "research" | "publications" | "teaching" | "tools" | "about" | "lost";

/** Every drawing has a version for large windows, and one for phones and narrow windows. */
export type Variant = "desk" | "phone";

type Disc = { x: number; y: number; r: number };

export type View = {
  /** Size of the drawing. Everything else is given in its coordinates. */
  width: number;
  height: number;
  /** The planet: its radius, the middle of it, and the height of its highest point. */
  radius: number;
  middle: number;
  top: number;
  /** Where the page stands on the planet, in degrees. Home is at 0. */
  angle: number;
  /** The big sun, only above the horizon on the home page. */
  sun: Disc;
  /** The second one. Its look depends on its age, see star.ts */
  star: { x: number; y: number; age: number; size: number };
  /** The moon of the night side, where lost visitors end up. */
  moon: Disc;
  sky: string;
  ground: string;
};

const DAY = { sky: "#d5d8d6", ground: "#f7f7f5" };
const NIGHT = { sky: "#33383b", ground: "#1f2224" };

/** What the pages have in common, apart from the home page which is closer to a smaller planet. */
const COMMON = {
  desk: {
    ...DAY,
    ...{ width: 1280, height: 466, radius: 2800, middle: 830, top: 322 },
    sun: { x: 842, y: 620, r: 142 }, // under the horizon
    moon: { x: 862, y: 620, r: 172 }, // same
  },
  phone: {
    ...DAY,
    ...{ width: 390, height: 330, radius: 900, middle: 215, top: 262 },
    sun: { x: 228, y: 480, r: 60 },
    moon: { x: 240, y: 460, r: 66 },
  },
};

/** The second sun gets older from page to page. */
const STAR = {
  desk: { x: 1150, y: 138, size: 1 },
  phone: { x: 338, y: 92, size: 0.53 },
};

export const VIEWS: Record<Variant, Record<PageId, View>> = {
  desk: {
    home: {
      ...DAY,
      ...{ width: 1280, height: 720, radius: 1200, middle: 760, top: 445 },
      angle: 0,
      sun: { x: 842, y: 392, r: 142 },
      star: { x: 1118, y: 190, age: 0, size: 1 },
      moon: { x: 862, y: 760, r: 172 },
    },
    research: { ...COMMON.desk, angle: 48, star: { ...STAR.desk, age: 0 } },
    publications: { ...COMMON.desk, angle: 76, star: { ...STAR.desk, age: 1 } },
    teaching: { ...COMMON.desk, angle: 104, star: { ...STAR.desk, age: 2 } },
    tools: { ...COMMON.desk, angle: 132, star: { ...STAR.desk, age: 3, y: 168 }, sky: "#dad5d0" },
    about: { ...COMMON.desk, angle: 160, star: { ...STAR.desk, age: 4 }, sky: "#dfd8d0" },
    lost: {
      ...COMMON.desk,
      ...NIGHT,
      angle: 250,
      star: { ...STAR.desk, age: 0, size: 0 },
      moon: { x: 862, y: 262, r: 172 },
    },
  },
  phone: {
    home: {
      ...DAY,
      ...{ width: 390, height: 545, radius: 430, middle: 214, top: 412 },
      angle: 0,
      sun: { x: 228, y: 378, r: 60 },
      star: { x: 326, y: 226, age: 0, size: 0.53 },
      moon: { x: 240, y: 560, r: 66 },
    },
    research: { ...COMMON.phone, angle: 48, star: { ...STAR.phone, age: 0 } },
    publications: { ...COMMON.phone, angle: 76, star: { ...STAR.phone, age: 1 } },
    teaching: { ...COMMON.phone, angle: 104, star: { ...STAR.phone, age: 2 } },
    tools: { ...COMMON.phone, angle: 132, star: { ...STAR.phone, age: 3, x: 354, y: 100 }, sky: "#dad5d0" },
    about: { ...COMMON.phone, angle: 160, star: { ...STAR.phone, age: 4 }, sky: "#dfd8d0" },
    lost: {
      ...COMMON.phone,
      ...NIGHT,
      angle: 250,
      star: { ...STAR.phone, age: 0, size: 0 },
      moon: { x: 240, y: 250, r: 66 },
    },
  },
};

export const PAGES = Object.keys(VIEWS.desk) as PageId[];
