import { createSignal, For, onCleanup, onMount } from "solid-js";
import "./SectionNav.css";

/** Links to the sections of a page. They stay visible and follow the scroll. */
export default function SectionNav(props: { sections: { id: string; label: string }[] }) {
  const [current, setCurrent] = createSignal(props.sections[0].id);

  onMount(() => {
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const reached = props.sections.filter(
        ({ id }) => document.getElementById(id)!.getBoundingClientRect().top < window.innerHeight / 3,
      );
      setCurrent((atEnd && window.scrollY > 0 ? props.sections : reached).at(-1)?.id ?? props.sections[0].id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    onCleanup(() => window.removeEventListener("scroll", update));
  });

  return (
    <nav class="section-nav" aria-label="On this page">
      <For each={props.sections}>
        {(section) => (
          <a href={`#${section.id}`} aria-current={current() === section.id ? "true" : undefined}>
            {section.label}
          </a>
        )}
      </For>
    </nav>
  );
}
