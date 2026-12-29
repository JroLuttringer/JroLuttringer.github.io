import { useLocation } from "@solidjs/router";
import { For, Show, Suspense, type ParentProps } from "solid-js";
import type { PageId } from "~/world/views";
import World from "~/world/World";

const LINKS: { href: string; text: string; page: PageId }[] = [
  { href: "/research", text: "Research", page: "research" },
  { href: "/publications", text: "Publications", page: "publications" },
  { href: "/teaching", text: "Teaching", page: "teaching" },
  { href: "/tools", text: "Tools", page: "tools" },
  { href: "/about", text: "About", page: "about" },
];

/** The menu, the planet, and the page that stands on it. */
export default function Layout(props: ParentProps) {
  const location = useLocation();
  const page = (): PageId => {
    const path = location.pathname.replace(/\/+$/, "") || "/";
    return path === "/" ? "home" : (LINKS.find((link) => link.href === path)?.page ?? "lost");
  };

  return (
    <div class="site" classList={{ night: page() === "lost", supernova: page() === "about" }}>
      <header class="menu">
        <Show when={page() !== "home"}>
          <a class="menu-home" href="/">
            <span>Jean-Romain Luttringer</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M3 12 12 4l9 8M5.5 10v10.5h13V10"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path d="M10 14.5h4v6h-4z" fill="var(--color-sun)" />
            </svg>
          </a>
        </Show>
        <nav class="menu-links" aria-label="Pages">
          <For each={LINKS}>
            {(link) => (
              <a href={link.href} aria-current={page() === link.page ? "page" : undefined}>
                {link.text}
              </a>
            )}
          </For>
        </nav>
      </header>
      <World page={page()} hash={location.hash} />
      <main>
        <Suspense>{props.children}</Suspense>
      </main>
    </div>
  );
}
