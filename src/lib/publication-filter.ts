import { createSignal } from "solid-js";
import type { Publication } from "./publications";

// Shared by the list of publications and by the blocks standing on the planet
const [type, setType] = createSignal<string>("");
const [query, setQuery] = createSignal("");
export { type, setType, query, setQuery };

const plain = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export const isShown = (pub: Publication) => {
  if (type() && pub.type.id !== type()) return false;
  const text = plain(
    [pub.title, pub.venue, pub.editor ?? "", pub.year, ...pub.authors, ...(pub.awards ?? [])].join(" "),
  );
  return plain(query())
    .split(/\s+/)
    .every((word) => text.includes(word));
};
