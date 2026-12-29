// The whole site stands on one small planet. Every page has its own spot on it, and
// a camera that looks at that spot. Changing page turns the planet to the next one.

export type PageId = "home" | "research" | "publications" | "teaching" | "tools" | "about" | "lost";
export type Variant = "desk" | "phone";

type Sun = { x: number; y: number; r: number };

export type View = {
  /** Size of the drawing. Everything else is given in its coordinates. */
  width: number;
  height: number;
  /** The planet: its radius, and where its highest point is. */
  R: number;
  cx: number;
  top: number;
  /** Where the page stands on the planet, in degrees. Home is at 0. */
  angle: number;
  /** The first sun, only above the horizon on the home page. */
  sun: Sun;
  /** The second one, whose look depends on its age. */
  star: { x: number; y: number; age: number; size: number };
  /** The moon of the night side, where lost visitors end up. */
  moon: Sun;
  sky: string;
  ground: string;
};

const DAY = { sky: "#d5d8d6", ground: "#f7f7f5" };
const NIGHT = { sky: "#33383b", ground: "#1f2224" };

const ANGLES: Record<PageId, number> = {
  home: 0,
  research: 48,
  publications: 76,
  teaching: 104,
  tools: 132,
  about: 160,
  lost: 250,
};

/**
 * The life of the second sun. It swells and reddens from page to page, collapses, and is a
 * supernova by the time the visitor reaches the About page. Going back rewinds it.
 */
const AGES: Record<PageId, number> = { home: 0, lost: 0, research: 0, publications: 1, teaching: 2, tools: 3, about: 4 };

const LIFE: { age: number; r: number; color: string }[] = [
  { age: 0, r: 20, color: "#eecdb1" },
  { age: 1, r: 33, color: "#ebb88d" },
  { age: 2, r: 53, color: "#e29b66" },
  { age: 3, r: 88, color: "#d27a52" },
  { age: 3.45, r: 108, color: "#c4583f" },
  { age: 3.7, r: 6, color: "#fff4e6" },
  { age: 4, r: 38, color: "#fffaf2" },
];
const SWOLLEN = 3.45;
const COLLAPSE = 3.7;
const EXPLODED = 4;

/** What the explosion throws out, from the outside in. */
const SHELLS = [
  { r: 262, color: "#e9dccd" },
  { r: 196, color: "#eecdb1" },
  { r: 134, color: "#e8a676" },
  { r: 82, color: "#f8e0c6" },
];

const desk = { width: 1280, height: 466, R: 2800, cx: 830, top: 322 };
const phone = { width: 390, height: 330, R: 900, cx: 215, top: 262 };

const page = (id: Exclude<PageId, "home" | "lost">, variant: Variant): View => {
  const wide = variant === "desk";
  return {
    ...(wide ? desk : phone),
    ...DAY,
    ...(id === "tools" && { sky: "#dad5d0" }),
    ...(id === "about" && { sky: "#dfd8d0" }), // lit by the explosion
    angle: ANGLES[id],
    sun: wide ? { x: 842, y: 620, r: 142 } : { x: 228, y: 480, r: 60 },
    star: {
      ...(wide ? { x: 1150, y: id === "tools" ? 168 : 138, size: 1 } : { x: id === "tools" ? 354 : 338, y: id === "tools" ? 100 : 92, size: 0.53 }),
      age: AGES[id],
    },
    moon: wide ? { x: 862, y: 620, r: 172 } : { x: 240, y: 460, r: 66 },
  };
};

const pages = (variant: Variant) => ({
  research: page("research", variant),
  publications: page("publications", variant),
  teaching: page("teaching", variant),
  tools: page("tools", variant),
  about: page("about", variant),
});

export const VIEWS: Record<Variant, Record<PageId, View>> = {
  desk: {
    ...pages("desk"),
    home: {
      ...DAY,
      width: 1280, height: 720, R: 1200, cx: 760, top: 445, angle: ANGLES.home,
      sun: { x: 842, y: 392, r: 142 },
      star: { x: 1118, y: 190, age: AGES.home, size: 1 },
      moon: { x: 862, y: 760, r: 172 },
    },
    lost: {
      ...page("research", "desk"), ...NIGHT, angle: ANGLES.lost,
      star: { x: 1150, y: 138, age: AGES.lost, size: 0 },
      moon: { x: 862, y: 262, r: 172 },
    },
  },
  phone: {
    ...pages("phone"),
    home: {
      ...DAY,
      width: 390, height: 545, R: 430, cx: 214, top: 412, angle: ANGLES.home,
      sun: { x: 228, y: 378, r: 60 },
      star: { x: 326, y: 226, age: AGES.home, size: 0.53 },
      moon: { x: 240, y: 560, r: 66 },
    },
    lost: {
      ...page("research", "phone"), ...NIGHT, angle: ANGLES.lost,
      star: { x: 338, y: 92, age: AGES.lost, size: 0 },
      moon: { x: 240, y: 250, r: 66 },
    },
  },
};

const radians = (degrees: number) => (degrees * Math.PI) / 180;
const degrees = (radians: number) => (radians * 180) / Math.PI;

/** Height of the ground at x, and its slope there in degrees. */
export const groundAt = (view: View, x: number) => ({
  y: view.top + view.R - Math.sqrt(view.R ** 2 - (x - view.cx) ** 2),
  slope: degrees(Math.asin((x - view.cx) / view.R)),
});

/** Transform that puts a scene where the camera sees it. Scenes are drawn as seen by their own camera. */
export const sceneTransform = (scene: View, camera: View) => {
  const zoom = camera.R / scene.R;
  const turn = radians(scene.angle - camera.angle);
  const a = zoom * Math.cos(turn);
  const b = zoom * Math.sin(turn);
  const y = scene.top + scene.R;
  return [a, b, -b, a, camera.cx - a * scene.cx + b * y, camera.top + camera.R - b * scene.cx - a * y] as const;
};

/** Whether some of a scene is in front of the camera. `half` is half the width of the window, in drawing units. */
export const isInSight = (scene: View, camera: View, half: number) => {
  const away = Math.abs(((scene.angle - camera.angle + 540) % 360) - 180);
  const seen = half + 60 >= camera.R ? 90 : degrees(Math.asin((half + 60) / camera.R));
  return away < seen + degrees((scene.width * 0.6) / scene.R);
};

/** Turns the short way round. */
export const turnBetween = (from: View, to: View) => ((to.angle - from.angle + 540) % 360) - 180;

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mixSun = <T extends Sun>(a: T, b: T, t: number) => ({
  x: mix(a.x, b.x, t),
  y: mix(a.y, b.y, t),
  r: mix(a.r, b.r, t),
});
const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mixColor = (a: string, b: string, t: number) => {
  const to = channels(b);
  return "#" + channels(a).map((from, i) => Math.round(mix(from, to[i], t)).toString(16).padStart(2, "0")).join("");
};

/** The end of the star, once the planet has stopped on the About page: how old it is after some milliseconds. */
export const LAST_MOMENTS = 1500;
export const lastMoments = (elapsed: number) => {
  const collapse = 450;
  if (elapsed < collapse) return mix(SWOLLEN, COLLAPSE, (elapsed / collapse) ** 3);
  return mix(COLLAPSE, EXPLODED, Math.min(1, (elapsed - collapse) / (LAST_MOMENTS - collapse)));
};
export const isDying = (from: View, to: View) => to.star.age === EXPLODED && from.star.age < SWOLLEN;

/** How far the explosion has gone, from 0 to 1. */
export const explosion = (star: View["star"]) => {
  const t = Math.max(0, (star.age - COLLAPSE) / (EXPLODED - COLLAPSE));
  return 1 - (1 - t) ** 3;
};

/** The discs to draw for the second sun: what it has thrown out, then itself. */
export const starDiscs = (star: View["star"]) => {
  const blast = explosion(star);
  const next = Math.max(1, LIFE.findIndex((moment) => moment.age >= star.age));
  const [a, b] = [LIFE[next - 1], LIFE[next]];
  const t = (star.age - a.age) / (b.age - a.age);
  return [
    ...SHELLS.map((shell) => ({ r: shell.r * blast * star.size, color: shell.color })),
    { r: mix(a.r, b.r, t) * star.size, color: mixColor(a.color, b.color, t) },
  ];
};

/** The camera on its way from one page to another, t going from 0 to 1. */
export const between = (from: View, to: View, t: number, age = mix(from.star.age, to.star.age, t)): View => ({
  width: to.width,
  height: mix(from.height, to.height, t),
  R: from.R * (to.R / from.R) ** t,
  cx: mix(from.cx, to.cx, t),
  top: mix(from.top, to.top, t),
  angle: from.angle + turnBetween(from, to) * t,
  sun: mixSun(from.sun, to.sun, t),
  star: {
    x: mix(from.star.x, to.star.x, t),
    y: mix(from.star.y, to.star.y, t),
    age,
    size: mix(from.star.size, to.star.size, t),
  },
  moon: mixSun(from.moon, to.moon, t),
  sky: mixColor(from.sky, to.sky, t),
  ground: mixColor(from.ground, to.ground, t),
});
