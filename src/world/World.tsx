import { createEffect, createSignal, For, on, onCleanup, onMount, Show, type JSX } from "solid-js";
import { between, isInSight, sceneTransform, turnBetween, VIEWS, type PageId, type Variant, type View } from "./geometry";
import HomeNotes from "./HomeNotes";
import PublicationChart from "./PublicationChart";
import Signposts from "./Signposts";
import homeLabel from "./scenes/home.txt?raw";
import "./scenes/home.css";
import "./world.css";

const PAGES = Object.keys(VIEWS.desk) as PageId[];

// scenes/<page>.<desk|phone>.<back|front>.svg: "back" is behind the horizon, "front" stands on the ground
const drawings = import.meta.glob("./scenes/*.svg", { eager: true, query: "?raw", import: "default" }) as Record<string, string>;
const drawing = (page: PageId, variant: Variant, side: "back" | "front") =>
  drawings[`./scenes/${page}.${variant}.${side}.svg`] ?? "";

/** What stands on the drawing: links, notes... in the coordinates of the drawing. */
const Overlay = (props: { page: PageId; variant: Variant }): JSX.Element =>
  props.page === "home" ? <HomeNotes variant={props.variant} />
  : props.page === "publications" ? <PublicationChart variant={props.variant} />
  : <Signposts page={props.page} variant={props.variant} />;

const Planet = (props: { page: PageId; hash: string; variant: Variant; ready: boolean }) => {
  const views = VIEWS[props.variant];
  let root!: HTMLDivElement;
  let front!: HTMLDivElement;
  let ground!: SVGCircleElement;
  let below!: SVGRectElement;
  const suns: Partial<Record<"sun" | "star" | "moon", SVGCircleElement>> = {};
  const scenes = new Map<PageId, { back?: SVGGElement; front?: HTMLDivElement }>();
  const part = (page: PageId) => scenes.get(page) ?? scenes.set(page, {}).get(page)!;

  // The page is rendered at rest, in front of its own scene
  const start = views[props.page];
  let camera = start;

  const show = (view: View, resting?: PageId, fade = 1, target?: PageId) => {
    camera = view;
    root.style.background = view.sky;
    ground.setAttribute("cx", String(view.cx));
    ground.setAttribute("cy", String(view.top + view.R));
    ground.setAttribute("r", String(view.R));
    ground.style.fill = below.style.fill = view.ground;
    below.setAttribute("x", String(view.cx - view.R));
    below.setAttribute("y", String(view.top + view.R));
    below.setAttribute("width", String(view.R * 2));
    for (const name of ["sun", "star", "moon"] as const) {
      const { x, y, r } = view[name];
      suns[name]!.setAttribute("cx", String(x));
      suns[name]!.setAttribute("cy", String(y));
      suns[name]!.setAttribute("r", String(Math.max(0, r)));
    }
    suns.star!.style.fill = view.star.color;

    const half = root.clientWidth / 2 / scale();
    for (const page of PAGES) {
      const { back, front } = part(page);
      const visible = resting ? page === resting : isInSight(views[page], view, half);
      const matrix = `matrix(${sceneTransform(views[page], view).join(",")})`;
      if (back) {
        back.style.display = visible ? "" : "none";
        back.setAttribute("transform", matrix);
        back.style.opacity = page === target ? "" : String(fade);
      }
      if (front) {
        front.style.display = visible ? "" : "none";
        front.style.transform = resting ? "" : matrix;
        front.style.opacity = resting || page === target ? "" : String(fade);
      }
    }
  };

  const scale = () => Number(getComputedStyle(document.documentElement).getPropertyValue("--s")) || 1;

  onMount(() => {
    let frame = 0;
    let timer = 0;
    const html = document.documentElement;
    const arrive = (page: PageId) => {
      cancelAnimationFrame(frame);
      show(views[page], page);
      front.classList.remove("turning");
    };

    createEffect(
      on(
        () => [props.page, props.ready] as const,
        ([page], previous) => {
          if (!previous || previous[0] === page) return arrive(page);
          cancelAnimationFrame(frame);
          clearTimeout(timer);

          const from = camera;
          const to = views[page];
          // Links to a section of another page go straight to it
          const straight = matchMedia("(prefers-reduced-motion: reduce)").matches || props.hash !== "" || root.clientWidth === 0;
          if (straight) return arrive(page);

          const duration = Math.min(1700, 900 + 6 * Math.abs(turnBetween(from, to)));
          html.style.setProperty("--turn", `${duration}ms`);
          html.classList.add("turning");
          timer = window.setTimeout(() => html.classList.remove("turning"), duration + 400);
          front.classList.add("turning");

          const begin = performance.now();
          const step = (now: number) => {
            const t = Math.min(1, Math.max(0, (now - begin) / duration));
            if (t === 1) return arrive(page);
            const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
            show(between(from, to, eased), undefined, Math.min(1, (1 - t) * 5), page);
            frame = requestAnimationFrame(step);
          };
          show(from, undefined, 1, page);
          frame = requestAnimationFrame(step);
        },
      ),
    );
    onCleanup(() => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    });
  });

  return (
    <>
      <div class={`planet ${props.variant}`} ref={root} style={{ background: start.sky }}>
        <svg class="stage" width={start.width} height="10" aria-hidden="true">
          <circle ref={suns.sun} cx={start.sun.x} cy={start.sun.y} r={start.sun.r} fill="#e2935c" />
          <circle ref={suns.star} cx={start.star.x} cy={start.star.y} r={start.star.r} style={{ fill: start.star.color }} />
          <circle ref={suns.moon} cx={start.moon.x} cy={start.moon.y} r={start.moon.r} fill="#eecdb2" />
          <For each={PAGES}>
            {(page) => (
              <Show when={drawing(page, props.variant, "back") && (page === props.page || props.ready)}>
                <g
                  ref={(el) => (part(page).back = el)}
                  style={{ display: page === props.page ? "" : "none" }}
                  innerHTML={drawing(page, props.variant, "back")}
                />
              </Show>
            )}
          </For>
          <circle ref={ground} cx={start.cx} cy={start.top + start.R} r={start.R} style={{ fill: start.ground }} />
          <rect ref={below} x={start.cx - start.R} y={start.top + start.R} width={start.R * 2} height="20000" style={{ fill: start.ground }} />
        </svg>
      </div>
      <div class={`planet front ${props.variant}`} ref={front}>
        <div class="stage" style={{ width: `${start.width}px` }}>
          <For each={PAGES}>
            {(page) => (
              <Show when={page === props.page || props.ready}>
                <div
                  class={`scene scene-${page}`}
                  ref={(el) => (part(page).front = el)}
                  style={{
                    width: `${views[page].width}px`,
                    height: `${views[page].height}px`,
                    display: page === props.page ? "" : "none",
                  }}
                >
                  <svg
                    viewBox={`0 0 ${views[page].width} ${views[page].height}`}
                    {...(page === "home" ? { role: "img", "aria-label": homeLabel } : { "aria-hidden": "true" })}
                    innerHTML={drawing(page, props.variant, "front")}
                  />
                  <Overlay page={page} variant={props.variant} />
                </div>
              </Show>
            )}
          </For>
        </div>
      </div>
    </>
  );
};

export default function World(props: { page: PageId; hash: string }) {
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
