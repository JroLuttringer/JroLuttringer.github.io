// The messages of the home page. In home/*.svg, a packet says where it goes and when:
//   data-path:  its journey, as an SVG path
//   data-trip:  how long the journey takes, in seconds
//   data-ahead: how many seconds it is ahead of the first message
//   data-end-size: its size at the end of the journey, if it shrinks with the distance
// The Morse code is painted along the wire, as the dashes of a line: it moves by shifting the dashes.
//
// Positions are written as SVG attributes and not in CSS (offset-path, or a transform in px),
// because Safari gets those wrong when the page is zoomed.

import { degrees, mix } from "./math";

/** Time in the drawing: forwards, a short stop, backwards, a short stop, and forwards again. */
const CLOCK = [
  { lasts: 15, moves: 15 },
  { lasts: 0.5, moves: 0 },
  { lasts: 5, moves: -5 },
  { lasts: 0.5, moves: 0 },
  { lasts: 14, moves: 14 },
];
// In all, it must move by a multiple of every trip (3, 6 and 12 seconds), or the loop would jump
const LOOP = CLOCK.reduce((total, part) => total + part.lasts, 0);

/** Where the first message is at the beginning, in seconds since it left. */
const START = 1.35;

/** The time in the drawing after some seconds, going back to 0 at the end of a loop. */
const drawingTime = (seconds: number) => {
  let left = seconds % LOOP;
  let time = 0;
  for (const { lasts, moves } of CLOCK) {
    if (left <= lasts) return time + (moves * left) / lasts;
    left -= lasts;
    time += moves;
  }
  return time;
};

/** The remainder, positive even when time goes backwards. */
const wrap = (value: number, length: number) => ((value % length) + length) % length;

const packet = (element: SVGElement) => {
  const { path, trip, ahead, endSize = "1" } = element.dataset;
  const route = document.createElementNS("http://www.w3.org/2000/svg", "path");
  route.setAttribute("d", path!);
  const length = route.getTotalLength();

  return (time: number) => {
    const progress = wrap(START + Number(ahead) + time, Number(trip)) / Number(trip);
    const distance = progress * length;
    const { x, y } = route.getPointAtLength(distance);
    const before = route.getPointAtLength(distance - 0.1);
    const after = route.getPointAtLength(distance + 0.1);
    const angle = degrees(Math.atan2(after.y - before.y, after.x - before.x));
    const size = mix(1, Number(endSize), progress);
    element.setAttribute("transform", `translate(${x} ${y}) rotate(${angle}) scale(${size})`);
  };
};

const morse = (element: SVGElement) => {
  const start = Number(element.getAttribute("stroke-dashoffset"));
  const dashes = element.getAttribute("stroke-dasharray")!.split(" ").map(Number);
  const length = dashes.reduce((total, dash) => total + dash, 0);
  const speed = length / Number(element.dataset.trip);
  return (time: number) => element.setAttribute("stroke-dashoffset", String(start - speed * time));
};

/** Moves the messages of a drawing for as long as it is on screen. Returns a function that stops them. */
export const movePackets = (drawing: SVGSVGElement) => {
  const movers = [
    ...Array.from(drawing.querySelectorAll<SVGElement>(".packet"), packet),
    ...Array.from(drawing.querySelectorAll<SVGElement>(".morse"), morse),
  ];
  const moveTo = (time: number) => movers.forEach((move) => move(time));
  moveTo(0);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  let frame = 0;
  const run = () => {
    let begin: number | undefined;
    const step = (now: number) => {
      begin ??= now;
      moveTo(drawingTime((now - begin) / 1000));
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  };
  const observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) run();
  });
  observer.observe(drawing);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
  };
};
