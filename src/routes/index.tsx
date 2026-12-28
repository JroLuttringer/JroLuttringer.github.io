import { Title } from "@solidjs/meta";
import { A } from "@solidjs/router";
import { createSignal, For, onCleanup, onMount, Show } from "solid-js";
import { mountTopology } from "~/components/topology";
import { courses } from "~/lib/courses";
import { projects } from "~/lib/projects";
import { allPublications } from "~/lib/publications";
import { quotes } from "~/lib/quotes";
import { tools } from "~/lib/tools";
import "./index.css";

// Marked "selected: true" in data/publications.yaml
const selectedPapers = allPublications.filter((pub) => pub.selected).sort((a, b) => b.year - a.year);

// Shown next to the email button
const profiles = [{ label: "ORCID", href: "https://orcid.org/0000-0002-1809-7723" }];

// Like on a road sign: where to go, and how much there is
const destinations = [
  { href: "/publications", label: "Publications", via: "Routing, traffic engineering, measurements, time travel", count: allPublications.length },
  { href: "/research", label: "Research", via: `${projects.map((p) => p.acronym).join(", ")}, talks and awards`, count: projects.length },
  { href: "/teaching", label: "Teaching", via: "Courses, materials, TER subjects, students", count: courses.currentCourses.length + courses.previousCourses.length },
  { href: "/tools", label: "Tools", via: tools.filter((tool) => tool.selected).map((tool) => tool.title).join(", ") + " and others", count: tools.length },
  { href: "/about", label: "About", via: "Experience, education, activities" },
];

export default function Home() {
  const [emailRevealed, setEmailRevealed] = createSignal(false);
  const emailAddress = () => ["jr", ".", "luttringer", "@", "unistra", ".", "fr"].join("");
  const obfuscatedEmail = "jr [dot] luttringer [at] unistra [dot] fr";
  const openEmail = () => {
    setEmailRevealed(true);
    window.location.href = `mailto:${emailAddress()}`;
  };

  const [delivery, setDelivery] = createSignal({ quote: quotes[0], hops: 0 });
  const [status, setStatus] = createSignal({ cuts: 0, reachable: true });
  const [paused, setPaused] = createSignal(false);
  let stage!: HTMLDivElement;
  let topology: ReturnType<typeof mountTopology> | undefined;

  onMount(() => {
    topology = mountTopology(stage, "/images/jro-pic.jpg", quotes, {
      onDeliver: (quote, hops) => setDelivery({ quote, hops }),
      onStatus: setStatus,
    });
  });
  onCleanup(() => topology?.destroy());

  const togglePaused = () => {
    setPaused(!paused());
    topology?.setPaused(paused());
  };

  const statusText = () => {
    const { cuts, reachable } = status();
    if (!reachable) return "Destination unreachable. No opinion can get to him.";
    if (cuts === 0) return "Click a link to cut it, or a colleague to hear from them.";
    return `${cuts} ${cuts === 1 ? "link" : "links"} cut, still routing.`;
  };

  return (
    <div class="home">
      <Title>Jean-Romain Luttringer - Academic Portfolio</Title>

      <header class="hero">
        <h1>Jean-Romain Luttringer</h1>

        <div class="hero-text">
          <figure class="quote">
            <blockquote>“{delivery().quote.text}”</blockquote>
            <figcaption>
              {delivery().quote.signature}
              <Show when={delivery().hops}>
                <span class="quote-hops">delivered in {delivery().hops} hops</span>
              </Show>
            </figcaption>
          </figure>

          <div class="identity">
            <p class="identity-role">Assistant Professor at the University of Strasbourg</p>
            <p>
              IUT Robert Schuman, CS Department
              <br />
              ICube Laboratory, Network Research Group
            </p>
            <p class="contact">
              <Show when={emailRevealed()} fallback={<button type="button" onClick={openEmail}>Email me</button>}>
                <span>{obfuscatedEmail}</span>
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
        </div>

        <div class="topology" ref={stage} />
        <div class="topology-bar">
          <p class="topology-status" classList={{ unreachable: !status().reachable }}>{statusText()}</p>
          <Show when={status().cuts > 0}>
            <button type="button" onClick={() => topology?.repair()}>Repair</button>
          </Show>
          <button type="button" class="topology-pause" onClick={togglePaused}>
            {paused() ? "Play" : "Pause"}
          </button>
        </div>
      </header>

      <section class="statement">
        <p class="statement-lead">
          I study how networks choose their paths, what happens when those paths break, and how to map the parts that stay hidden.
        </p>
        <p>
          I also teach computer networks, routing protocols, software development, CI/CD, and network programming.
        </p>
      </section>

      <section class="papers">
        <h2>Three papers to start with</h2>
        <For each={selectedPapers}>
          {(paper) => (
            <article>
              <h3>
                <A href={`/publications#${paper.id}`}>{paper.title}</A>
              </h3>
              <p>
                {paper.venue}, {paper.year}
              </p>
              <Show when={paper.awards?.length}>
                <p>{paper.awards!.join(", ")}</p>
              </Show>
            </article>
          )}
        </For>
      </section>

      <nav class="sign" aria-label="Pages">
        <For each={destinations}>
          {(destination) => (
            <A href={destination.href}>
              <span class="sign-name">{destination.label}</span>
              <span class="sign-via">{destination.via}</span>
              <span class="sign-count">{destination.count}</span>
            </A>
          )}
        </For>
      </nav>
    </div>
  );
}
