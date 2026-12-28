/**
 * A small network with traffic going from its left to its right node, on the shortest path.
 * Clicking a link cuts it: the traffic is rerouted on the shortest remaining path.
 */

const WIDTH = 640;
const HEIGHT = 400;

const nodes: Record<string, [x: number, y: number]> = {
  src: [26, 206], a: [150, 92], b: [166, 290], c: [292, 40], d: [300, 190],
  e: [318, 376], f: [448, 110], g: [464, 282], dst: [614, 196],
};

const links: [string, string][] = [
  ["src", "a"], ["src", "b"], ["a", "b"], ["a", "c"], ["a", "d"], ["b", "d"], ["b", "e"], ["c", "f"],
  ["d", "f"], ["d", "g"], ["e", "g"], ["f", "g"], ["f", "dst"], ["g", "dst"],
];

const SPEED = 130; // units per second
const INTERVAL = 900; // ms between two packets

type Packet = { from: string; to: string; link: number; progress: number; dot: SVGCircleElement };

/** `hops` is undefined when no route is left. */
export type TopologyStatus = { cuts: number; hops?: number };

const length = ([a, b]: [string, string]) => Math.hypot(nodes[a][0] - nodes[b][0], nodes[a][1] - nodes[b][1]);
const otherEnd = (link: number, node: string) => (links[link][0] === node ? links[link][1] : links[link][0]);

/** Dijkstra towards the destination: for each node that can reach it, the next link to follow. */
function nextLinks(cut: Set<number>) {
  const distance: Record<string, number> = { dst: 0 };
  const next: Record<string, number> = {};
  const todo = new Set(Object.keys(nodes));
  while (todo.size) {
    const node = [...todo].reduce((a, b) => ((distance[a] ?? Infinity) <= (distance[b] ?? Infinity) ? a : b));
    if (distance[node] === undefined) break;
    todo.delete(node);
    links.forEach((link, i) => {
      if (cut.has(i) || !link.includes(node)) return;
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
  let next = nextLinks(cut);
  let packets: Packet[] = [];
  let paused = false;
  let visible = true;
  let wait = 0;
  let last = 0;
  let frame = 0;

  const el = <K extends keyof SVGElementTagNameMap>(name: K, attrs: Record<string, string | number>, parent: Element) => {
    const node = document.createElementNS("http://www.w3.org/2000/svg", name);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
    parent.append(node);
    return node;
  };

  const update = () => {
    next = nextLinks(cut);
    const path: number[] = [];
    for (let node = "src"; node !== "dst" && next[node] !== undefined; node = otherEnd(next[node], node)) path.push(next[node]);
    groups.forEach((group, i) => {
      group.classList.toggle("cut", cut.has(i));
      group.classList.toggle("on-path", path.includes(i));
      group.setAttribute("aria-pressed", String(cut.has(i)));
    });
    onStatus({ cuts: cut.size, hops: path.length || undefined });
  };

  const toggle = (i: number) => {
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
  const svg = el("svg", { viewBox: `0 0 ${WIDTH} ${HEIGHT}`, role: "group", "aria-label": "Interactive network" }, root);
  const groups = links.map(([a, b], i) => {
    const [[x1, y1], [x2, y2]] = [nodes[a], nodes[b]];
    const group = el("g", { class: "link", role: "button", tabindex: 0, "aria-label": `Cut link ${i + 1}` }, svg);
    el("line", { class: "link-target", x1, y1, x2, y2 }, group);
    el("line", { class: "link-line", x1, y1, x2, y2 }, group);
    const mark = el("g", { class: "link-cut", transform: `translate(${(x1 + x2) / 2} ${(y1 + y2) / 2})` }, group);
    el("circle", { r: 13 }, mark);
    el("path", { d: "M-6 -6L6 6M6 -6L-6 6" }, mark);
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
    el("circle", { class: end ? "router end" : "router", cx, cy, r: end ? 20 : 12 }, svg);
  }

  const step = (now: number) => {
    frame = requestAnimationFrame(step);
    const dt = Math.min(now - last, 50);
    last = now;
    if (paused || !visible || calm.matches) return;

    wait -= dt;
    if (wait <= 0 && next.src !== undefined) {
      wait = INTERVAL;
      packets.push({ from: "src", to: otherEnd(next.src, "src"), link: next.src, progress: 0, dot: el("circle", { r: 7 }, traffic) });
    }

    packets = packets.filter((packet) => {
      packet.progress += (SPEED * dt) / 1000 / length(links[packet.link]);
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
  update();
  frame = requestAnimationFrame(step);

  return {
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
