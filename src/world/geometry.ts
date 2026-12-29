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
  /** The second one gets older from page to page, and is young again on the home page. */
  star: Sun & { color: string };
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

const STAR: Record<Exclude<PageId, "home" | "lost">, [desk: number, phone: number, color: string]> = {
  research: [20, 11, "#eecdb1"],
  publications: [26, 14, "#ecc19f"],
  teaching: [33, 17, "#e8b28b"],
  tools: [41, 20.5, "#e2a078"],
  about: [51, 24.5, "#d98c66"],
};

const desk = { width: 1280, height: 466, R: 2800, cx: 830, top: 322 };
const phone = { width: 390, height: 330, R: 900, cx: 215, top: 262 };

const page = (id: keyof typeof STAR, variant: Variant): View => {
  const wide = variant === "desk";
  const [deskRadius, phoneRadius, color] = STAR[id];
  return {
    ...(wide ? desk : phone),
    ...DAY,
    angle: ANGLES[id],
    sun: wide ? { x: 842, y: 620, r: 142 } : { x: 228, y: 480, r: 60 },
    star: { ...(wide ? { x: 1150, y: 138, r: deskRadius } : { x: 338, y: 92, r: phoneRadius }), color },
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
      star: { x: 1118, y: 190, r: 20, color: STAR.research[2] },
      moon: { x: 862, y: 760, r: 172 },
    },
    lost: {
      ...page("research", "desk"), ...NIGHT, angle: ANGLES.lost,
      star: { x: 1150, y: 138, r: 0, color: "#33383b" },
      moon: { x: 862, y: 262, r: 172 },
    },
  },
  phone: {
    ...pages("phone"),
    home: {
      ...DAY,
      width: 390, height: 545, R: 430, cx: 214, top: 412, angle: ANGLES.home,
      sun: { x: 228, y: 378, r: 60 },
      star: { x: 326, y: 226, r: 11, color: STAR.research[2] },
      moon: { x: 240, y: 560, r: 66 },
    },
    lost: {
      ...page("research", "phone"), ...NIGHT, angle: ANGLES.lost,
      star: { x: 338, y: 92, r: 0, color: "#33383b" },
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

/** The camera on its way from one page to another, t going from 0 to 1. */
export const between = (from: View, to: View, t: number): View => ({
  width: to.width,
  height: mix(from.height, to.height, t),
  R: from.R * (to.R / from.R) ** t,
  cx: mix(from.cx, to.cx, t),
  top: mix(from.top, to.top, t),
  angle: from.angle + turnBetween(from, to) * t,
  sun: mixSun(from.sun, to.sun, t),
  star: { ...mixSun(from.star, to.star, t), color: mixColor(from.star.color, to.star.color, t) },
  moon: mixSun(from.moon, to.moon, t),
  sky: mixColor(from.sky, to.sky, t),
  ground: mixColor(from.ground, to.ground, t),
});
