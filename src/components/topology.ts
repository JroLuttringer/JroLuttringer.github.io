/**
 * The network of the home page, which illustrates one research question at a time:
 * - choose: traffic follows a chosen waypoint rather than the default route;
 * - recover: a link fails and the traffic is rerouted. Links can be cut by clicking them;
 * - reveal: a probe discovers the routers hidden inside a tunnel.
 */
export type Scene = "choose" | "recover" | "reveal";

/** `reachable` is false when the visitor cut every route. */
export type TopologyStatus = { cuts: number; reachable: boolean };

const WIDTH = 640;
const HEIGHT = 420;

const nodes: Record<string, [x: number, y: number]> = {
  src: [28, 214], a: [150, 104], b: [160, 318], c: [302, 40], d: [308, 206],
  e: [316, 366], f: [456, 106], g: [468, 312], dst: [612, 212],
  // Hidden inside the tunnel a-f
  h1: [252, 104.7], h2: [354, 105.3],
};

const links: [string, string][] = [
  ["src", "a"], ["src", "b"], ["a", "c"], ["a", "d"], ["b", "d"], ["b", "e"], ["c", "f"], ["d", "f"],
  ["d", "g"], ["e", "g"], ["f", "g"], ["f", "dst"], ["g", "dst"], ["a", "f"],
];
const TUNNEL = links.length - 1; // only exists in the "reveal" scene

const routes = {
  default: ["src", "b", "e", "g", "dst"],
  choose: ["src", "a", "c", "f", "dst"],
  reveal: ["src", "a", "f", "dst"],
};

const SPEED = 130; // units per second
const INTERVAL = 900; // ms between two packets
const PROBE_INTERVAL = 5200;
const FAILURE_DELAY = 2600; // ms before the first failure of the "recover" scene

type Packet = { from: string; to: string; link: number; progress: number; dot: SVGCircleElement };

const length = ([a, b]: [string, string]) => Math.hypot(nodes[a][0] - nodes[b][0], nodes[a][1] - nodes[b][1]);
const otherEnd = (link: number, node: string) => (links[link][0] === node ? links[link][1] : links[link][0]);
const linkBetween = (a: string, b: string) => links.findIndex((link) => link.includes(a) && link.includes(b));

/** The next link to follow from each node of a fixed route. */
const along = (route: string[]) =>
  Object.fromEntries(route.slice(0, -1).map((node, i) => [node, linkBetween(node, route[i + 1])]));

/** Dijkstra towards the destination: the next link to follow from each node that can reach it. */
function shortest(cut: Set<number>) {
  const distance: Record<string, number> = { dst: 0 };
  const next: Record<string, number> = {};
  const todo = new Set(Object.keys(nodes));
  while (todo.size) {
    const node = [...todo].reduce((a, b) => ((distance[a] ?? Infinity) <= (distance[b] ?? Infinity) ? a : b));
    if (distance[node] === undefined) break;
    todo.delete(node);
    links.forEach((link, i) => {
      if (i === TUNNEL || cut.has(i) || !link.includes(node)) return;
      const other = otherEnd(i, node);
      const d = distance[node] + length(link);
      if (d < (distance[other] ?? Infinity)) {
        distance[other] = d;
        next[other] = i;
      }
    });
  }
  return next;
}

export function mountTopology(root: HTMLElement, onStatus: (status: TopologyStatus) => void) {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const cut = new Set<number>();
  let scene: Scene = "choose";
  let next: Record<string, number> = {};
  let packets: Packet[] = [];
  let failure = 0; // ms left before a link fails by itself, 0 if none is planned
  let paused = false;
  let visible = true;
  let wait = 0;
  let last = 0;
  let frame = 0;

  const el = <K extends keyof SVGElementTagNameMap>(name: K, attrs: Record<string, string | number>, parent: Element, text = "") => {
    const node = document.createElementNS("http://www.w3.org/2000/svg", name);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
    node.textContent = text;
    parent.append(node);
    return node;
  };

  /** Links followed from the source to the destination, empty if there is no route. */
  const path = () => {
    const followed: number[] = [];
    for (let node = "src"; node !== "dst"; node = otherEnd(next[node], node)) {
      if (next[node] === undefined) return [];
      followed.push(next[node]);
    }
    return followed;
  };

  const update = () => {
    next = scene === "recover" ? shortest(cut) : along(routes[scene]);
    const current = path();
    const standard = scene === "choose" ? Object.values(along(routes.default)) : [];
    groups.forEach((group, i) => {
      group.classList.toggle("cut", cut.has(i));
      group.classList.toggle("on-path", current.includes(i));
      group.classList.toggle("default-path", standard.includes(i));
      if (scene === "recover" && i !== TUNNEL) {
        group.setAttribute("role", "button");
        group.setAttribute("tabindex", "0");
        group.setAttribute("aria-label", `Cut link ${i + 1}`);
        group.setAttribute("aria-pressed", String(cut.has(i)));
      } else {
        for (const name of ["role", "tabindex", "aria-label", "aria-pressed"]) group.removeAttribute(name);
      }
    });
    onStatus({ cuts: cut.size, reachable: current.length > 0 });
  };

  const toggle = (i: number) => {
    if (scene !== "recover" || i === TUNNEL) return;
    failure = 0;
    if (!cut.delete(i)) cut.add(i);
    // Packets on a link that is cut turn back to the node they come from
    for (const packet of packets) {
      if (packet.link !== i || !cut.has(i)) continue;
      [packet.from, packet.to] = [packet.to, packet.from];
      packet.progress = 1 - packet.progress;
    }
    update();
  };

  root.replaceChildren();
  const svg = el("svg", { viewBox: `0 0 ${WIDTH} ${HEIGHT}`, role: "group", "aria-label": "Network" }, root);
  const groups = links.map(([a, b], i) => {
    const [[x1, y1], [x2, y2]] = [nodes[a], nodes[b]];
    const group = el("g", { class: i === TUNNEL ? "link tunnel" : "link" }, svg);
    el("line", { class: "link-target", x1, y1, x2, y2 }, group);
    el("line", { class: "link-line", x1, y1, x2, y2 }, group);
    const mark = el("g", { class: "link-cut", transform: `translate(${(x1 + x2) / 2} ${(y1 + y2) / 2})` }, group);
    el("circle", { r: 14 }, mark);
    el("path", { d: "M-7 -7L7 7M7 -7L-7 7" }, mark);
    group.addEventListener("click", () => toggle(i));
    group.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      toggle(i);
    });
    return group;
  });
  const traffic = el("g", { class: "traffic" }, svg);
  for (const [name, [cx, cy]] of Object.entries(nodes)) {
    const end = name === "src" || name === "dst";
    const kind = end ? "router end" : name.startsWith("h") ? "router hidden-router" : "router";
    el("circle", { class: `${kind} router-${name}`, cx, cy, r: end ? 18 : 12 }, svg);
  }
  el("text", { class: "note note-choose", x: 302, y: 16, "text-anchor": "middle" }, svg, "chosen waypoint");
  el("text", { class: "note note-choose note-default", x: 316, y: 410, "text-anchor": "middle" }, svg, "default route");
  el("text", { class: "note note-reveal", x: 303, y: 140, "text-anchor": "middle" }, svg, "hidden routers");

  const clear = () => {
    for (const packet of packets) packet.dot.remove();
    packets = [];
    wait = 0;
  };

  const setScene = (value: Scene) => {
    scene = value;
    cut.clear();
    clear();
    failure = scene === "recover" ? FAILURE_DELAY : 0;
    svg.setAttribute("data-scene", scene);
    svg.classList.toggle("reveal-1", calm.matches);
    svg.classList.toggle("reveal-2", calm.matches);
    // Without animation, directly show the network after the failure
    if (calm.matches && failure) toggle(shortest(cut).src);
    else update();
  };

  const step = (now: number) => {
    frame = requestAnimationFrame(step);
    const dt = Math.min(now - last, 50);
    last = now;
    if (paused || !visible || calm.matches) return;

    if (failure > 0 && (failure -= dt) <= 0) toggle(path()[1]);

    wait -= dt;
    if (wait <= 0 && next.src !== undefined) {
      wait = scene === "reveal" ? PROBE_INTERVAL : INTERVAL;
      packets.push({ from: "src", to: otherEnd(next.src, "src"), link: next.src, progress: 0, dot: el("circle", { r: 7 }, traffic) });
    }

    packets = packets.filter((packet) => {
      packet.progress += (SPEED * dt) / 1000 / length(links[packet.link]);
      if (packet.link === TUNNEL) {
        if (packet.progress > 1 / 3) svg.classList.add("reveal-1");
        if (packet.progress > 2 / 3) svg.classList.add("reveal-2");
      }
      if (packet.progress >= 1) {
        const node = packet.to;
        // Arrived, or no route left: the packet is dropped
        if (node === "dst" || next[node] === undefined) {
          packet.dot.remove();
          return false;
        }
        Object.assign(packet, { from: node, to: otherEnd(next[node], node), link: next[node], progress: 0 });
      }
      const [a, b] = [nodes[packet.from], nodes[packet.to]];
      packet.dot.setAttribute("cx", String(a[0] + (b[0] - a[0]) * packet.progress));
      packet.dot.setAttribute("cy", String(a[1] + (b[1] - a[1]) * packet.progress));
      return true;
    });
  };

  const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
  observer.observe(root);
  setScene(scene);
  frame = requestAnimationFrame(step);

  return {
    setScene,
    repair: () => {
      cut.clear();
      update();
    },
    setPaused: (value: boolean) => (paused = value),
    destroy: () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    },
  };
}
