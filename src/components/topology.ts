import type { Quote } from "~/lib/quotes";

/**
 * A small network in which colleagues send their opinions, carried by a hot potato.
 * Clicking a link cuts it: the potato is rerouted on the shortest remaining path.
 */

type Point = [x: number, y: number];
type Layout = { width: number; height: number; photo: number; nodes: Record<string, Point>; labels: Record<string, [dx: number, dy: number, anchor: string]> };

const wide: Layout = {
  width: 1080,
  height: 360,
  photo: 84,
  nodes: {
    very: [226, 48], esteemed: [226, 190], w: [226, 326],
    a: [396, 128], b: [404, 262], c: [530, 38], d: [562, 186], e: [540, 332],
    f: [752, 66], g: [742, 314], h: [734, 192], me: [980, 190],
  },
  labels: { very: [-26, 6, "end"], esteemed: [-26, 6, "end"], w: [-26, 6, "end"] },
};

const narrow: Layout = {
  width: 350,
  height: 500,
  photo: 62,
  nodes: {
    very: [14, 34], esteemed: [336, 108], w: [14, 176],
    a: [120, 112], b: [112, 226], c: [222, 134], d: [200, 212], e: [40, 300],
    f: [318, 246], g: [96, 356], h: [222, 304], me: [196, 428],
  },
  labels: { very: [-10, -20, "start"], esteemed: [10, -22, "end"], w: [-10, -20, "start"] },
};

const links: [string, string][] = [
  ["very", "a"], ["very", "c"], ["esteemed", "a"], ["esteemed", "b"], ["w", "b"], ["w", "e"],
  ["a", "c"], ["a", "d"], ["b", "d"], ["b", "e"], ["c", "f"], ["d", "f"], ["d", "h"], ["e", "g"],
  ["h", "f"], ["h", "g"], ["f", "me"], ["h", "me"], ["g", "me"],
];
// The narrow layout is not a rotation of the wide one: esteemed is next to c
const narrowLinks = links.map(([a, b]) => (a === "esteemed" ? [a, b === "a" ? "c" : "f"] : [a, b]) as [string, string]);

const names: Record<string, string> = { very: "Very esteemed colleague", esteemed: "Esteemed colleague", w: "W." };

const SPEED = 250; // units per second
const REST = 4500; // ms between a delivery and the next departure

export type TopologyEvents = {
  onDeliver: (quote: Quote, hops: number) => void;
  onStatus: (status: { cuts: number; reachable: boolean }) => void;
};

export function mountTopology(root: HTMLElement, photo: string, quotes: Quote[], events: TopologyEvents) {
  const media = window.matchMedia("(max-width: 720px)");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const cut = new Set<number>();

  let layout = wide;
  let edges = links;
  let lines: SVGLineElement[] = [];
  let potato: SVGGElement;
  let ring: SVGCircleElement;

  let quote = quotes[0];
  let next = 1;
  let from = "";
  let to = ""; // "" when the potato is held by the node `from`
  let edge = -1;
  let progress = 0;
  let hops = 0;
  let moving = false;
  let departure = 1200;
  let paused = false;
  let visible = true;
  let last = 0;
  let frame = 0;

  const el = <K extends keyof SVGElementTagNameMap>(name: K, attrs: Record<string, string | number>, parent: Element) => {
    const node = document.createElementNS("http://www.w3.org/2000/svg", name);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
    parent.append(node);
    return node;
  };

  const length = (i: number) => {
    const [a, b] = edges[i].map((n) => layout.nodes[n]);
    return Math.hypot(a[0] - b[0], a[1] - b[1]);
  };

  /** Dijkstra towards "me": the links to follow from a node, or undefined if there is no route. */
  const route = (start: string): number[] | undefined => {
    const distance: Record<string, number> = { me: 0 };
    const via: Record<string, number> = {};
    const todo = new Set(Object.keys(layout.nodes));
    while (todo.size) {
      const node = [...todo].reduce((a, b) => ((distance[a] ?? Infinity) <= (distance[b] ?? Infinity) ? a : b));
      todo.delete(node);
      if (distance[node] === undefined) break;
      edges.forEach((ends, i) => {
        if (cut.has(i) || !ends.includes(node)) return;
        const other = ends[0] === node ? ends[1] : ends[0];
        // Colleagues do not forward the traffic of others
        if (node in names) return;
        const d = distance[node] + length(i);
        if (d < (distance[other] ?? Infinity)) {
          distance[other] = d;
          via[other] = i;
        }
      });
    }
    if (distance[start] === undefined) return undefined;
    const path: number[] = [];
    for (let node = start; node !== "me"; ) {
      const i = via[node];
      path.push(i);
      node = edges[i][0] === node ? edges[i][1] : edges[i][0];
    }
    return path;
  };

  const place = () => {
    const a = layout.nodes[from];
    const b = to ? layout.nodes[to] : a;
    const x = a[0] + (b[0] - a[0]) * progress;
    const y = a[1] + (b[1] - a[1]) * progress;
    potato.setAttribute("transform", `translate(${x} ${y}) rotate(${(x + y) * 1.2})`);
  };

  const paint = () => {
    const path = moving ? (route(to || from) ?? []) : [];
    if (moving && to) path.push(edge);
    lines.forEach((line, i) => {
      const group = line.parentElement!;
      group.classList.toggle("cut", cut.has(i));
      group.classList.toggle("on-path", path.includes(i) && !cut.has(i));
      group.setAttribute("aria-pressed", String(cut.has(i)));
    });
    potato.style.display = moving ? "" : "none";
    events.onStatus({ cuts: cut.size, reachable: !moving || route(to || from) !== undefined || to === "me" });
  };

  const deliver = () => {
    moving = false;
    departure = REST;
    events.onDeliver(quote, hops);
    ring.classList.remove("received");
    void ring.getBoundingClientRect(); // restarts the animation
    ring.classList.add("received");
    paint();
  };

  const send = (q: Quote) => {
    quote = q;
    next = (quotes.indexOf(q) + 1) % quotes.length;
    from = q.from;
    to = "";
    progress = 0;
    hops = 0;
    moving = true;
    if (calm.matches) {
      const path = route(from);
      if (path) {
        hops = path.length;
        return deliver();
      }
    }
    place();
    paint();
  };

  const toggle = (i: number) => {
    cut.has(i) ? cut.delete(i) : cut.add(i);
    // Cut under the potato: it turns back to the previous node
    if (moving && to && edge === i && cut.has(i)) {
      [from, to] = [to, from];
      progress = 1 - progress;
    }
    if (calm.matches && moving) send(quote);
    paint();
  };

  const step = (now: number) => {
    frame = requestAnimationFrame(step);
    const dt = Math.min(now - last, 50);
    last = now;
    if (paused || !visible || calm.matches) return;

    if (!moving) {
      departure -= dt;
      if (departure <= 0) send(quotes[next]);
      return;
    }
    if (!to) {
      const path = route(from);
      if (!path) return; // waits for a repaired link
      edge = path[0];
      to = edges[edge][0] === from ? edges[edge][1] : edges[edge][0];
      progress = 0;
      paint();
    }
    progress += (SPEED * dt) / 1000 / length(edge);
    // The potato stops at the edge of the photo
    const end = to === "me" ? 1 - (layout.photo + 6) / length(edge) : 1;
    if (progress >= end) {
      hops++;
      if (to === "me") return deliver();
      from = to;
      to = "";
      progress = 0;
    }
    place();
  };

  const build = () => {
    layout = media.matches ? narrow : wide;
    edges = media.matches ? narrowLinks : links;
    cut.clear();
    moving = false;
    departure = Math.min(departure, 1200);
    root.replaceChildren();

    const svg = el("svg", { viewBox: `0 0 ${layout.width} ${layout.height}`, role: "group", "aria-label": "A network between colleagues and Jean-Romain" }, root);
    lines = edges.map(([a, b], i) => {
      const [[x1, y1], [x2, y2]] = [layout.nodes[a], layout.nodes[b]];
      const group = el("g", { class: "link", role: "button", tabindex: 0, "aria-pressed": "false", "aria-label": `Link ${i + 1}, cut or repair` }, svg);
      el("line", { class: "link-target", x1, y1, x2, y2 }, group);
      const line = el("line", { class: "link-line", x1, y1, x2, y2 }, group);
      const mark = el("g", { class: "link-cut", transform: `translate(${(x1 + x2) / 2} ${(y1 + y2) / 2})` }, group);
      el("circle", { r: 13 }, mark);
      el("path", { d: "M-5 -5L5 5M5 -5L-5 5" }, mark);
      group.addEventListener("click", () => toggle(i));
      group.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        toggle(i);
      });
      return line;
    });

    for (const [name, [x, y]] of Object.entries(layout.nodes)) {
      if (name === "me") continue;
      if (!(name in names)) {
        el("circle", { class: "router", cx: x, cy: y, r: 11 }, svg);
        continue;
      }
      const [dx, dy, anchor] = layout.labels[name];
      const group = el("g", { class: "colleague", role: "button", tabindex: 0, "aria-label": `Send an opinion from ${names[name]}` }, svg);
      el("circle", { cx: x, cy: y, r: 13 }, group);
      el("text", { x: x + dx, y: y + dy, "text-anchor": anchor }, group).textContent = names[name];
      const box = group.getBBox();
      const target = el("rect", { x: box.x - 8, y: box.y - 8, width: box.width + 16, height: box.height + 16, fill: "transparent" }, group);
      group.prepend(target); // the gap between the label and the node is clickable too
      const ask = () => {
        const own = quotes.filter((q) => q.from === name);
        send(own[(own.indexOf(quote) + 1) % own.length]);
      };
      group.addEventListener("click", ask);
      group.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        ask();
      });
    }

    const [x, y] = layout.nodes.me;
    const r = layout.photo;
    const clip = el("clipPath", { id: "topology-photo" }, svg);
    el("circle", { cx: x, cy: y, r }, clip);
    el("image", { href: photo, x: x - r, y: y - r, width: 2 * r, height: 2 * r, "clip-path": "url(#topology-photo)" }, svg);
    ring = el("circle", { class: "me", cx: x, cy: y, r }, svg);

    potato = el("g", { class: "potato" }, svg);
    el("path", { d: "M-15 1C-16 -8 -7 -12 1 -10C10 -12 17 -6 15 2C16 10 8 12 0 10C-8 13 -15 9 -15 1Z" }, potato);
    el("path", { class: "potato-eyes", d: "M-7 -3l3 1M4 4l3 -1M5 -5l2 1" }, potato);
    paint();
  };

  const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
  observer.observe(root);
  media.addEventListener("change", build);
  build();
  frame = requestAnimationFrame(step);

  return {
    repair: () => {
      cut.clear();
      paint();
    },
    setPaused: (value: boolean) => (paused = value),
    destroy: () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      media.removeEventListener("change", build);
    },
  };
}
