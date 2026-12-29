import { For, onCleanup, onMount, Show } from "solid-js";
import { groundAt } from "./camera";
import { HOME, OBJECTS } from "./drawings";
import HomeNotes from "./HomeNotes";
import { degrees, radians } from "./math";
import { movePackets } from "./packets";
import PublicationChart from "./PublicationChart";
import { SCENES } from "./scenes";
import { VIEWS, type PageId, type Variant } from "./views";

type Props = { page: PageId; variant: Variant };

/** Pages drawn with the objects of scenes.ts. The two others have their own drawing. */
const sceneOf = (props: Props) =>
  props.page === "home" || props.page === "publications" ? undefined : SCENES[props.page][props.variant];

const HOME_LABEL =
  "A small planet at sunset, crossed by the history of networks. A Chappe tower signals with its arms. At the foot of the first telegraph pole, someone in a small station reads them through a telescope. The message then follows telegraph wires in Morse code, goes through a pneumatic tube into an early computer, and crosses a network of routers linked by buried cables to reach an antenna that points at a second, distant sun. One router is on fire and another is asleep, so the packets share the other routes. One more router is hidden deep underground. A small person sits on the sleeping one and toasts a marshmallow over the flames.";

/** What is behind the horizon. */
export const SceneBack = (props: Props) => {
  const fireScale = props.variant === "desk" ? 1 : 0.62;
  const hills = sceneOf(props)?.hills ?? [];
  // The slopes go on well under the horizon, for wide windows
  const slopes = (x: number, y: number, w: number) =>
    `M${x - 7.65 * w} ${y + 6.5 * w}L${x - 0.75 * w} ${y + 0.5 * w}L${x} ${y}` +
    `L${x + 0.55 * w} ${y + 0.42 * w}L${x + 8.65 * w} ${y + 7.5 * w}Z`;
  return (
    <Show when={props.page !== "home"} fallback={<g innerHTML={HOME[`${props.variant}-back`]} />}>
      <For each={hills}>{(hill) => <path d={slopes(hill.x, hill.y, hill.width)} fill="#c6cbc8" />}</For>
      {/* The fires are lit one after the other */}
      <For each={hills}>
        {(hill, i) => (
          <g
            class="lit"
            style={{ "animation-delay": `${0.6 + i() * 0.9}s` }}
            transform={`translate(${hill.x} ${hill.y + 1}) scale(${fireScale})`}
            innerHTML={OBJECTS.fire}
          />
        )}
      </For>
    </Show>
  );
};

const Home = (props: { variant: Variant }) => {
  const view = VIEWS[props.variant].home;
  let svg!: SVGSVGElement;
  onMount(() => onCleanup(movePackets(svg)));
  return (
    <>
      <svg
        ref={svg}
        viewBox={`0 0 ${view.width} ${view.height}`}
        role="img"
        aria-label={HOME_LABEL}
        innerHTML={HOME[`${props.variant}-front`]}
      />
      <HomeNotes variant={props.variant} />
    </>
  );
};

const Objects = (props: Props) => {
  const view = VIEWS[props.variant][props.page];
  const scene = sceneOf(props)!;
  const signpostDepth = (props.variant === "desk" ? 44 : 28) + (props.page === "lost" ? 14 : 0);

  const place = ({ x, scale, aimedFrom }: (typeof scene.items)[number]) => {
    const { y, slope } = groundAt(view, x);
    const onGround = `translate(${x} ${y}) rotate(${slope}) scale(${scale})`;
    if (!aimedFrom) return onGround;
    const from = {
      x: x + scale * aimedFrom * Math.sin(radians(slope)),
      y: y - scale * aimedFrom * Math.cos(radians(slope)),
    };
    const aim = degrees(Math.atan2(view.star.y - from.y, view.star.x - from.x));
    return `${onGround} translate(0 ${-aimedFrom}) rotate(${aim - slope})`;
  };

  return (
    <>
      <svg viewBox={`0 0 ${view.width} ${view.height}`} aria-hidden="true">
        <Show when={scene.cables}>
          {(cables) => <path d={cables().path(view)} fill="none" stroke="#26292b" stroke-width={cables().width} />}
        </Show>
        <For each={scene.items}>{(item) => <g transform={place(item)} innerHTML={OBJECTS[item.object]} />}</For>
      </svg>
      <nav aria-label="On this page">
        <For each={scene.signposts}>
          {(post) => (
            <a
              class="signpost"
              href={post.href}
              style={{ left: `${post.x}px`, top: `${Math.round(groundAt(view, post.x).y + signpostDepth)}px` }}
            >
              {post.text}
            </a>
          )}
        </For>
      </nav>
    </>
  );
};

/** What stands on the ground, with its links and notes. */
export const SceneFront = (props: Props) => {
  if (props.page === "home") return <Home variant={props.variant} />;
  if (props.page === "publications") return <PublicationChart variant={props.variant} />;
  return <Objects {...props} />;
};
