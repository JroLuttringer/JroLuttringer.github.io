import { createEffect, createSignal, For, on, onCleanup, onMount, Show } from "solid-js";
import { isInSight, sceneTransform, turnPlanet, turnTime } from "./camera";
import { SceneBack, SceneFront } from "./Scene";
import { explosion, starDiscs } from "./star";
import { PAGES, VIEWS, type PageId, type Variant, type View } from "./views";
import "./world.css";
import "./notes.css";
import "./animations.css";

type Props = {
  page: PageId;
  /** The section the visitor asked for, such as "#awards". */
  hash: string;
};

/** What is on screen: the view of a page or, while the planet turns, something in between. */
type State = {
  camera: View;
  page: PageId;
  turning: boolean;
  /** Opacity of the pages that are only passing by. */
  passing: number;
};

/** The scale of the drawings, set in entry-server.tsx */
const scale = () => Number(getComputedStyle(document.documentElement).getPropertyValue("--scale")) || 1;

const Planet = (props: Props & { variant: Variant; ready: boolean }) => {
  const views = VIEWS[props.variant];
  const atRest = (page: PageId): State => ({ camera: views[page], page, turning: false, passing: 1 });

  const [state, setState] = createSignal(atRest(props.page));
  const camera = () => state().camera;
  let root!: HTMLDivElement;
  let halfWindow = 0;
  let stop = () => {};

  const goTo = (page: PageId) => {
    stop();
    const isHidden = root.clientWidth === 0; // the drawing for the other size of window
    const prefersStill = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // A link to a section goes straight to it
    if (isHidden || prefersStill || props.hash) return setState(atRest(page));

    const [from, to] = [camera(), views[page]];
    halfWindow = root.clientWidth / 2 / scale();
    hideTextWhileTurning(turnTime(from, to));
    stop = turnPlanet(
      from,
      to,
      (view, t) => setState({ camera: view, page, turning: true, passing: Math.min(1, (1 - t) * 5) }),
      () => setState(atRest(page)),
    );
  };
  onMount(() => createEffect(on(() => props.page, goTo, { defer: true })));
  onCleanup(() => stop());

  const isDrawn = (page: PageId) => page === state().page || props.ready;
  const isVisible = (page: PageId) =>
    page === state().page || (state().turning && isInSight(views[page], camera(), halfWindow));
  const place = (page: PageId) => (state().turning ? sceneTransform(views[page], camera()) : undefined);
  const opacity = (page: PageId) => (state().turning && page !== state().page ? state().passing : undefined);

  return (
    <>
      <div class={`planet ${props.variant}`} ref={root} style={{ background: camera().sky }}>
        <svg class="stage" aria-hidden="true">
          <circle cx={camera().sun.x} cy={camera().sun.y} r={camera().sun.r} fill="#e2935c" />
          <Star star={camera().star} waves={!state().turning} width={camera().width} />
          <circle cx={camera().moon.x} cy={camera().moon.y} r={camera().moon.r} fill="#eecdb2" />
          <For each={PAGES.filter((page) => page === "home" || page === "research")}>
            {(page) => (
              <Show when={isDrawn(page)}>
                <g display={isVisible(page) ? undefined : "none"} transform={place(page)} opacity={opacity(page)}>
                  <SceneBack page={page} variant={props.variant} />
                </g>
              </Show>
            )}
          </For>
          <Ground view={camera()} />
        </svg>
      </div>

      <div class={`planet front ${props.variant}`} classList={{ turning: state().turning }}>
        <div class="stage">
          <For each={PAGES}>
            {(page) => (
              <Show when={isDrawn(page)}>
                <div
                  class={`scene scene-${page}`}
                  style={{
                    display: isVisible(page) ? undefined : "none",
                    width: `${views[page].width}px`,
                    height: `${views[page].height}px`,
                    transform: place(page),
                    opacity: opacity(page),
                  }}
                >
                  <SceneFront page={page} variant={props.variant} />
                </div>
              </Show>
            )}
          </For>
        </div>
      </div>
    </>
  );
};

/** The second sun, and the light it keeps throwing out once it has exploded. */
const Star = (props: { star: View["star"]; waves: boolean; width: number }) => (
  <g transform={`translate(${props.star.x} ${props.star.y})`}>
    <For each={starDiscs(props.star).map((_, i) => i)}>
      {(i) => <circle r={starDiscs(props.star)[i].r} fill={starDiscs(props.star)[i].color} />}
    </For>
    <Show when={props.waves && explosion(props.star) > 0}>
      <circle class="wave" r={props.width * 0.2} />
      <circle class="wave late" r={props.width * 0.2} />
    </Show>
  </g>
);

/** The planet, and the ground under its widest part for the pages longer than it is. */
const Ground = (props: { view: View }) => {
  const center = () => props.view.top + props.view.radius;
  return (
    <>
      <circle cx={props.view.middle} cy={center()} r={props.view.radius} fill={props.view.ground} />
      <rect
        x={props.view.middle - props.view.radius}
        y={center()}
        width={props.view.radius * 2}
        height="20000"
        fill={props.view.ground}
      />
    </>
  );
};

/** The text of the new page appears at the end of the turn, see .turning in app.css */
let textTimer: number | undefined;
const hideTextWhileTurning = (duration: number) => {
  const html = document.documentElement;
  html.style.setProperty("--turn-time", `${duration}ms`);
  html.classList.add("turning");
  clearTimeout(textTimer);
  textTimer = window.setTimeout(() => html.classList.remove("turning"), duration + 400);
};

export default function World(props: Props) {
  // The other scenes are only added once the page is up: they are needed when the planet turns
  const [ready, setReady] = createSignal(false);
  onMount(() => setReady(true));
  return (
    <>
      <Planet page={props.page} hash={props.hash} variant="desk" ready={ready()} />
      <Planet page={props.page} hash={props.hash} variant="phone" ready={ready()} />
    </>
  );
}
