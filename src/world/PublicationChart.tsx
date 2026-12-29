import { For } from "solid-js";
import { allPublications } from "~/lib/publications";
import { isShown } from "~/lib/publication-filter";
import { groundAt } from "./camera";
import { radians } from "./math";
import { VIEWS, type Variant } from "./views";

const years = Array.from(new Set(allPublications.map((pub) => pub.year))).sort();

// Size of a block, and position of the first and last years
const SIZES = {
  desk: { width: 74, height: 32, gap: 3, first: 492, last: 1171, label: 22, note: 270 },
  phone: { width: 36, height: 19, gap: 2, first: 33, last: 357, label: 17, note: 230 },
};

/** One block per publication, piled up by year on the ground. */
export default function PublicationChart(props: { variant: Variant }) {
  const view = VIEWS[props.variant].publications;
  const size = SIZES[props.variant];
  const pace = (size.last - size.first) / Math.max(1, years.length - 1);
  const width = Math.min(size.width, pace * 0.8);

  return (
    <nav aria-label="Publications by year">
      <For each={years}>
        {(year, i) => {
          const x = size.first + i() * pace;
          const { y, slope } = groundAt(view, x);
          const angle = radians(slope);
          // A point `height` above the ground, straight up from it
          const above = (height: number) => [x + Math.sin(angle) * height, y - Math.cos(angle) * height];
          const [labelX, labelY] = above(-size.label);
          return (
            <>
              <For each={allPublications.filter((pub) => pub.year === year)}>
                {(pub, j) => {
                  const [cx, cy] = above(size.height / 2 + 1 + j() * (size.height + size.gap));
                  const left =
                    Math.min(Math.max(cx - size.note / 2, 10), view.width - size.note - 10) - (cx - width / 2);
                  return (
                    <a
                      class={`block type-${pub.type.id}`}
                      classList={{ dimmed: !isShown(pub) }}
                      href={`/publications#${pub.id}`}
                      aria-label={`${pub.title}, ${pub.type.label.toLowerCase()}, ${year}`}
                      style={{
                        left: `${(cx - width / 2).toFixed(1)}px`,
                        top: `${(cy - size.height / 2).toFixed(1)}px`,
                        width: `${width.toFixed(1)}px`,
                        height: `${size.height}px`,
                      }}
                    >
                      <span class="box" style={{ transform: `rotate(${slope.toFixed(2)}deg)` }} />
                      <span class="note" style={{ left: `${left.toFixed(0)}px`, width: `${size.note}px` }}>
                        <b>{pub.title}</b>
                        {pub.venue}
                      </span>
                    </a>
                  );
                }}
              </For>
              <a
                class="block-year"
                href={`/publications#y${year}`}
                style={{ left: `${labelX.toFixed(1)}px`, top: `${labelY.toFixed(1)}px` }}
              >
                {year}
              </a>
            </>
          );
        }}
      </For>
    </nav>
  );
}
