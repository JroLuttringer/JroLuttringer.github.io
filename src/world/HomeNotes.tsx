import { For } from "solid-js";
import type { Variant } from "./views";

/** Notes of the home page, that open on hover, tap or keyboard focus. */
const YEARS = [
  {
    year: "1794",
    text: "The first Chappe line links Paris and Lille. Its arms are read from afar, through a telescope.",
  },
  {
    year: "1845",
    text: "The first electric line, Paris to Rouen. Its needles still imitate Chappe’s arms. Morse code came later.",
  },
  {
    year: "1866",
    text: "Paris starts sending its post through pneumatic tubes, down in the sewers. It lasts until 1984.",
  },
  { year: "1973", text: "Cyclades, by Louis Pouzin. Messages travel as datagrams, and each one finds its own way." },
];

const WORK = [
  {
    title: "Balancing the load",
    text: "There is rarely only one good route. How do you share the traffic between several?",
  },
  {
    title: "Saving energy",
    text: "Networks are built for the busiest hour, but they stay fully on all night. They could adapt instead.",
  },
  {
    title: "Rerouting fast",
    text: "When something breaks, packets need another way out at once, before the whole network has caught up.",
  },
  {
    title: "Computing paths",
    text: "Which way should the data go? Everything I work on starts with that question, in one form or another.",
  },
  { title: "", text: "I also studied how to reveal hidden parts of the Internet." },
];

// Where the notes open: x and y of the date, then x, y, width and height of each area of the drawing
type Place = { years: [number, number, string][]; work: [number, number, number, number, string][] };
const up = (gap: number) => `top: auto; bottom: calc(100% + ${gap}px)`;
const PLACES: Record<Variant, Place> = {
  desk: {
    years: [
      [84, 674, "left: 0"],
      [284, 566, "left: 0"],
      [500, 494, "left: 0"],
      [546, 536, "left: 0"],
    ],
    work: [
      [606, 520, 430, 76, "left: 90px"],
      [762, 370, 84, 82, `left: 0; ${up(8)}`],
      [866, 366, 58, 100, `left: 0; ${up(8)}`],
      [680, 396, 40, 62, `left: -60px; ${up(32)}`],
      [876, 546, 42, 50, "left: -60px"],
    ],
  },
  phone: {
    years: [
      [16, 494, "left: 0"],
      [70, 466, "left: -30px"],
      [116, 446, "left: -60px"],
      [150, 498, "left: -100px"],
    ],
    work: [
      [172, 454, 146, 42, "left: -100px"],
      [184, 366, 50, 50, `left: -120px; ${up(8)}`],
      [248, 362, 34, 60, `left: -140px; ${up(8)}`],
      [154, 376, 36, 46, `left: -100px; ${up(18)}`],
      [243, 477, 28, 32, "left: -140px"],
    ],
  },
};

export default function HomeNotes(props: { variant: Variant }) {
  const places = PLACES[props.variant];
  return (
    <>
      <For each={YEARS}>
        {(item, i) => {
          const [x, y, side] = places.years[i()];
          return (
            <button type="button" class="year-note" style={{ left: `${x}px`, top: `${y}px` }}>
              {item.year}
              <span class="note" style={side}>
                {item.text}
              </span>
            </button>
          );
        }}
      </For>
      <For each={WORK}>
        {(item, i) => {
          const [x, y, width, height, side] = places.work[i()];
          return (
            <button
              type="button"
              class="spot"
              classList={{ probe: !item.title }}
              aria-label={item.title || "A hidden router"}
              style={{ left: `${x}px`, top: `${y}px`, width: `${width}px`, height: `${height}px` }}
            >
              <span class="note" style={side}>
                {item.title && <b>{item.title}</b>}
                {item.text}
              </span>
            </button>
          );
        }}
      </For>
    </>
  );
}
