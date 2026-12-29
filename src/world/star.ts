import { mix, mixColor } from "./math";
import type { View } from "./views";

// The life of the second sun. It swells and reddens from page to page, collapses, and is a
// supernova by the time the visitor reaches the About page. Going back rewinds it.

type Star = View["star"];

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
const COLLAPSED = 3.7;
const EXPLODED = 4;

/** What the explosion throws out, from the outside in. */
const SHELLS = [
  { r: 262, color: "#e9dccd" },
  { r: 196, color: "#eecdb1" },
  { r: 134, color: "#e8a676" },
  { r: 82, color: "#f8e0c6" },
];

/** How far the explosion has gone, from 0 to 1. */
export const explosion = (star: Star) => {
  const t = Math.max(0, (star.age - COLLAPSED) / (EXPLODED - COLLAPSED));
  return 1 - (1 - t) ** 3;
};

/** The discs to draw: what the star has thrown out, then the star itself. */
export const starDiscs = (star: Star) => {
  const next = Math.max(
    1,
    LIFE.findIndex((moment) => moment.age >= star.age),
  );
  const [a, b] = [LIFE[next - 1], LIFE[next]];
  const t = (star.age - a.age) / (b.age - a.age);
  return [
    ...SHELLS.map((shell) => ({ r: shell.r * explosion(star) * star.size, color: shell.color })),
    { r: mix(a.r, b.r, t) * star.size, color: mixColor(a.color, b.color, t) },
  ];
};

/** On the way to the About page, the star only swells. It dies once the planet has stopped. */
export const isDying = (from: Star, to: Star) => from.age < SWOLLEN && to.age === EXPLODED;
export const swelling = (from: Star, t: number) => mix(from.age, SWOLLEN, t);

const COLLAPSE_TIME = 450; // milliseconds
const EXPLOSION_TIME = 1050;
export const DEATH_TIME = COLLAPSE_TIME + EXPLOSION_TIME;

/** The age of the star some milliseconds after the planet has stopped. */
export const dyingAge = (elapsed: number) =>
  elapsed < COLLAPSE_TIME
    ? mix(SWOLLEN, COLLAPSED, (elapsed / COLLAPSE_TIME) ** 3)
    : mix(COLLAPSED, EXPLODED, Math.min(1, (elapsed - COLLAPSE_TIME) / EXPLOSION_TIME));
