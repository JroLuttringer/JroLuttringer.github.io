import { For } from "solid-js";
import { groundAt, VIEWS, type PageId, type Variant } from "./geometry";

type Signpost = { text: string; href: string; x: number };

/** Links under the drawings, to the sections of the page. x is the middle of the text. */
const SIGNPOSTS: Partial<Record<PageId, Record<Variant, Signpost[]>>> = {
  research: {
    desk: [
      { text: "Projects", href: "/research#projects", x: 544 },
      { text: "Supervised students", href: "/research#students", x: 712 },
      { text: "Presentations", href: "/research#presentations", x: 900 },
      { text: "Awards", href: "/research#awards", x: 1075 },
    ],
    phone: [
      { text: "Projects", href: "/research#projects", x: 60 },
      { text: "Students", href: "/research#students", x: 150 },
      { text: "Presentations", href: "/research#presentations", x: 244 },
      { text: "Awards", href: "/research#awards", x: 342 },
    ],
  },
  teaching: {
    desk: [
      { text: "Courses and materials", href: "/teaching#courses", x: 612 },
      { text: "TER subjects", href: "/teaching#ter", x: 846 },
      { text: "Past courses", href: "/teaching#past", x: 1054 },
    ],
    phone: [
      { text: "Courses", href: "/teaching#courses", x: 80 },
      { text: "TER subjects", href: "/teaching#ter", x: 210 },
      { text: "Past courses", href: "/teaching#past", x: 318 },
    ],
  },
  tools: {
    desk: [
      { text: "Some useful", href: "/tools#useful", x: 604 },
      { text: "Some less useful", href: "/tools#less-useful", x: 962 },
    ],
    phone: [
      { text: "Some useful", href: "/tools#useful", x: 86 },
      { text: "Some less useful", href: "/tools#less-useful", x: 270 },
    ],
  },
  lost: {
    desk: [{ text: "Back to the home page", href: "/", x: 862 }],
    phone: [{ text: "Back to the home page", href: "/", x: 240 }],
  },
};

export default function Signposts(props: { page: PageId; variant: Variant }) {
  const posts = SIGNPOSTS[props.page]?.[props.variant] ?? [];
  const depth = (props.variant === "desk" ? 44 : 28) + (props.page === "lost" ? 14 : 0);
  return (
    <nav aria-label="On this page">
      <For each={posts}>
        {(post) => (
          <a
            class="signpost"
            href={post.href}
            style={{ left: `${post.x}px`, top: `${(groundAt(VIEWS[props.variant][props.page], post.x).y + depth).toFixed(0)}px` }}
          >
            {post.text}
          </a>
        )}
      </For>
    </nav>
  );
}
