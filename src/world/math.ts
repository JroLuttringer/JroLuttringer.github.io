export const radians = (degrees: number) => (degrees * Math.PI) / 180;
export const degrees = (radians: number) => (radians * 180) / Math.PI;

/** From a to b, t going from 0 to 1. */
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** The same with two colors, such as "#d5d8d6". */
export const mixColor = (a: string, b: string, t: number) => {
  const to = channels(b);
  const mixed = channels(a).map((from, i) => Math.round(mix(from, to[i], t)));
  return "#" + mixed.map((channel) => channel.toString(16).padStart(2, "0")).join("");
};

/** Slow, fast, slow. */
export const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
