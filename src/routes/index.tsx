import { Title } from "@solidjs/meta";
import { A } from "@solidjs/router";
import { createSignal, For, onCleanup, onMount, Show } from "solid-js";
import { mountTopology, type Scene, type TopologyStatus } from "~/components/topology";
import { courses } from "~/lib/courses";
import { allPublications } from "~/lib/publications";
import { quotes } from "~/lib/quotes";
import { tools } from "~/lib/tools";
import "./index.css";

// Each question is illustrated by a scene of the network, and by the publication
// that has the same "home" value in data/publications.yaml
const questions: { scene: Scene; label: string; caption: string }[] = [
  {
    scene: "choose",
    label: "choose their paths",
    caption: "The default route is not always the best one. With source routing, packets carry the waypoints to go through.",
  },
  {
    scene: "recover",
    label: "recover when those paths break",
    caption: "When a link fails, traffic has to find another way, and fast. Click any link to cut it.",
  },
  {
    scene: "reveal",
    label: "hide some of their parts, and how to map them",
    caption: "Some routers sit inside tunnels, where usual measurements do not see them. The right probes reveal them.",
  },
];
const paperOf = (scene: Scene) => allPublications.find((pub) => pub.home === scene)!;

const selectedTools = tools.filter((tool) => tool.selected);

const profiles = [{ label: "ORCID", href: "https://orcid.org/0000-0002-1809-7723" }];

export default function Home() {
  const [emailRevealed, setEmailRevealed] = createSignal(false);
  const emailAddress = () => ["jr", ".", "luttringer", "@", "unistra", ".", "fr"].join("");
  const openEmail = () => {
    setEmailRevealed(true);
    window.location.href = `mailto:${emailAddress()}`;
  };

  const [question, setQuestion] = createSignal(questions[0]);
  const [status, setStatus] = createSignal<TopologyStatus>({ cuts: 0, reachable: true });
  const [paused, setPaused] = createSignal(false);
  let stage!: HTMLDivElement;
  let topology: ReturnType<typeof mountTopology> | undefined;

  onMount(() => (topology = mountTopology(stage, setStatus)));
  onCleanup(() => topology?.destroy());

  const select = (value: (typeof questions)[number]) => {
    setQuestion(value);
    topology?.setScene(value.scene);
  };
  const togglePaused = () => {
    setPaused(!paused());
    topology?.setPaused(paused());
  };

  return (
    <div>
      <Title>Jean-Romain Luttringer - Academic Portfolio</Title>

      <header class="split identity">
        <div class="identity-name">
          <img src="/images/jro-pic.jpg" alt="" width="270" height="270" />
          <h1>Jean-Romain Luttringer</h1>
        </div>
        <div>
          <p>
            Assistant Professor at the University of Strasbourg. I teach at the IUT Robert Schuman and do research at the ICube lab.
          </p>
          <p class="links">
            <Show when={emailRevealed()} fallback={<button type="button" onClick={openEmail}>Email</button>}>
              <span>jr [dot] luttringer [at] unistra [dot] fr</span>
            </Show>
            <For each={profiles}>
              {(profile) => (
                <a href={profile.href} target="_blank" rel="me noopener noreferrer">
                  {profile.label}
                </a>
              )}
            </For>
          </p>
        </div>
      </header>

      <section class="split work">
        <div class="questions">
          <h2>I study how networks</h2>
          <For each={questions}>
            {(item) => (
              <button type="button" aria-pressed={question() === item} onClick={() => select(item)}>
                {item.label}
              </button>
            )}
          </For>
          <p class="topology-caption" aria-live="polite">
            {status().reachable ? question().caption : "No route left: nothing gets through until a link is repaired."}
          </p>
          <p class="topology-links">
            <A href={`/publications#${paperOf(question().scene).id}`}>Read the paper</A>
          </p>
        </div>
        <div>
          <div class="topology" ref={stage} />
          <p class="topology-links">
            <Show when={status().cuts > 0}>
              <button type="button" onClick={() => topology?.repair()}>Repair the network</button>
            </Show>
            <button type="button" class="topology-pause" onClick={togglePaused}>
              {paused() ? "Play" : "Pause"}
            </button>
          </p>
        </div>
      </section>

      <section class="split">
        <div>
          <h2>Current courses</h2>
          <A href="/teaching">All my teaching</A>
        </div>
        <ul class="home-courses">
          <For each={courses.currentCourses}>
            {(course) => (
              <li>
                <Show when={course.materials} fallback={<span>{course.title}</span>}>
                  <a href={course.materials} target="_blank" rel="noopener noreferrer">{course.title}</a>
                </Show>
                <span class="muted">{course.level}</span>
              </li>
            )}
          </For>
        </ul>
      </section>

      <section class="split">
        <div>
          <h2>What colleagues say</h2>
        </div>
        <div class="pair">
          <For each={quotes}>
            {(quote) => (
              <figure>
                <blockquote>“{quote.text}”</blockquote>
                <figcaption class="muted">{quote.signature}</figcaption>
              </figure>
            )}
          </For>
        </div>
      </section>

      <section class="split">
        <div>
          <h2>Tools to play with</h2>
          <A href="/tools">All my tools</A>
        </div>
        <div class="pair home-tools">
          <For each={selectedTools}>
            {(tool) => (
              <a href={tool.primaryAction!.href} target="_blank" rel="noopener noreferrer">
                <img src={tool.image} alt="" />
                {tool.title}
              </a>
            )}
          </For>
        </div>
      </section>
    </div>
  );
}
