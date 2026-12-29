// The drawings are complete SVG files, so that they open in a browser or an editor. On the page
// they all go into the same drawing, so their <svg> becomes a <g>.

const read = (files: Record<string, unknown>) =>
  Object.fromEntries(
    Object.entries(files as Record<string, string>).map(([path, svg]) => [
      path.replace(/^.*\//, "").replace(".svg", ""),
      svg
        .replace(/<!--.*?-->\s*/gs, "")
        .replace(/^<svg xmlns="[^"]*" viewBox="[^"]*"/, "<g")
        .replace(/<\/svg>\s*$/, "</g>"),
    ]),
  );

/** "campfire", "router-on"... They stand on the ground at 0 0. */
export const OBJECTS = read(import.meta.glob("./objects/*.svg", { eager: true, query: "?raw", import: "default" }));

/** The home page: "desk-back" and "phone-back" are behind the horizon, "desk-front" and "phone-front" on the ground. */
export const HOME = read(import.meta.glob("./home/*.svg", { eager: true, query: "?raw", import: "default" }));
