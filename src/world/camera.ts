import { degrees, ease, mix, mixColor, radians } from "./math";
import { DEATH_TIME, dyingAge, isDying, swelling } from "./star";
import type { View } from "./views";

// Changing page turns the planet. The camera goes from the view of one page to the view of the
// next one, and every scene is drawn where that camera sees it.

/** Height of the ground at x, and its slope there in degrees. */
export const groundAt = (view: View, x: number) => ({
  y: view.top + view.radius - Math.sqrt(view.radius ** 2 - (x - view.middle) ** 2),
  slope: degrees(Math.asin((x - view.middle) / view.radius)),
});

/** Where the camera sees a scene. Scenes are drawn as seen from their own view. */
export const sceneTransform = (scene: View, camera: View) => {
  const zoom = camera.radius / scene.radius;
  const turn = radians(scene.angle - camera.angle);
  const a = zoom * Math.cos(turn);
  const b = zoom * Math.sin(turn);
  const center = scene.top + scene.radius;
  const x = camera.middle - a * scene.middle + b * center;
  const y = camera.top + camera.radius - b * scene.middle - a * center;
  return `matrix(${[a, b, -b, a, x, y].join(",")})`;
};

/** From one angle to another, the short way round: between -180 and 180. */
const turnBetween = (from: number, to: number) => ((to - from + 540) % 360) - 180;

/** Whether the camera sees some of a scene. `half` is half the width of the window, in the units of the drawing. */
export const isInSight = (scene: View, camera: View, half: number) => {
  const margin = 60;
  const edge = half + margin;
  const horizon = edge >= camera.radius ? 90 : degrees(Math.asin(edge / camera.radius));
  const sceneHalf = degrees((scene.width * 0.6) / scene.radius);
  return Math.abs(turnBetween(camera.angle, scene.angle)) < horizon + sceneHalf;
};

const mixDisc = (a: View["sun"], b: View["sun"], t: number) => ({
  x: mix(a.x, b.x, t),
  y: mix(a.y, b.y, t),
  r: mix(a.r, b.r, t),
});

/** The view on the way from one page to another, t going from 0 to 1. */
const between = (from: View, to: View, t: number): View => ({
  width: to.width,
  height: mix(from.height, to.height, t),
  radius: from.radius * (to.radius / from.radius) ** t,
  middle: mix(from.middle, to.middle, t),
  top: mix(from.top, to.top, t),
  angle: from.angle + turnBetween(from.angle, to.angle) * t,
  sun: mixDisc(from.sun, to.sun, t),
  star: {
    x: mix(from.star.x, to.star.x, t),
    y: mix(from.star.y, to.star.y, t),
    age: mix(from.star.age, to.star.age, t),
    size: mix(from.star.size, to.star.size, t),
  },
  moon: mixDisc(from.moon, to.moon, t),
  sky: mixColor(from.sky, to.sky, t),
  ground: mixColor(from.ground, to.ground, t),
});

/** How long the planet turns, in milliseconds. */
export const turnTime = (from: View, to: View) => Math.min(1700, 900 + 6 * Math.abs(turnBetween(from.angle, to.angle)));

/**
 * Takes the camera from one view to another. `onStep` gets the view and how far the turn has gone,
 * from 0 to 1. Returns a function that stops everything.
 */
export const turnPlanet = (from: View, to: View, onStep: (view: View, t: number) => void, onArrival: () => void) => {
  const duration = turnTime(from, to);
  const dying = isDying(from.star, to.star);
  const begin = performance.now();
  let frame = 0;

  const step = (now: number) => {
    const elapsed = Math.max(0, now - begin);
    if (elapsed >= duration + (dying ? DEATH_TIME : 0)) return onArrival();

    const t = Math.min(1, elapsed / duration);
    const view = between(from, to, ease(t));
    if (dying) view.star.age = t < 1 ? swelling(from.star, ease(t)) : dyingAge(elapsed - duration);
    onStep(view, t);
    frame = requestAnimationFrame(step);
  };
  onStep(from, 0);
  frame = requestAnimationFrame(step);
  return () => cancelAnimationFrame(frame);
};
