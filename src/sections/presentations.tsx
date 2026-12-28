import { A } from "@solidjs/router";
import { For } from "solid-js";
import { presentations, formatDate } from "~/lib/presentations";

export default function Presentations() {
  return (
    <section id="presentations" class="section">
      <h2>Presentations</h2>
      <p class="section-summary">
        Standalone presentations. The slides of a paper are with the paper, in{" "}
        <A href="/publications">Publications</A>.
      </p>

      <For each={[...presentations.scientific, ...presentations.misc]}>
        {(presentation) => (
          <article class="row">
            <div class="row-label">
              <p>{formatDate(presentation.date)}</p>
              <p>{presentation.venue}</p>
            </div>
            <div class="row-main">
              <h3>{presentation.title}</h3>
              <p>{presentation.description}</p>
              <div class="links">
                <a href={presentation.slides} target="_blank" rel="noopener noreferrer">
                  View slides
                </a>
              </div>
            </div>
          </article>
        )}
      </For>
    </section>
  );
}
