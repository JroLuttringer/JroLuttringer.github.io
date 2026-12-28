import { Title } from "@solidjs/meta";
import { For, Show } from "solid-js";

const awards: { year: number; title: string; work: string; note?: string }[] = [
  {
    year: 2023,
    title: "Ph.D. Thesis Prize of the University of Strasbourg",
    work: "“Path Computation in IP Networks: Reliable Hot-Potato Routing and Multi-Constrained Tunnels”",
    note: "Awarded to 20 new Ph.D. graduates of the University",
  },
  {
    year: 2021,
    title: "Best Paper Award of ALGOTEL 21",
    work: "“Le Problème à trois Contraintes: Calcul et Déploiement de Segments de Routage”",
    note: "A three-way tie was broken according to the presentation.",
  },
  {
    year: 2021,
    title: "Best Poster Award (Doctoral School)",
    work: "my thesis' poster",
    note: "Chosen among ~100 Students",
  },
  {
    year: 2019,
    title: "Internet Technical Committee/ISOC Paper of the Year 2019",
    work: "“TNT, Watch me Explode: A Light in the Dark for Revealing MPLS Tunnels”",
  },
  {
    year: 2019,
    title: "Best Paper Award of TMA 19",
    work: "“TNT, Watch me Explode: A Light in the Dark for Revealing MPLS Tunnels”",
  },
  {
    year: 2019,
    title: "Runner Up for Best Open Dataset of TMA 19",
    work: "“TNT, Watch me Explode: A Light in the Dark for Revealing MPLS Tunnels”",
  },
];

export default function Awards() {
  return (
    <div>
      <Title>Awards - Jean-Romain Luttringer</Title>
      <header class="page-heading">
        <h1>Awards & Recognition</h1>
        <p class="page-summary">
          Selected awards and distinctions received for research outputs, datasets, and doctoral work.
        </p>
      </header>

      <For each={awards}>
        {(award) => (
          <article class="row">
            <div class="row-label">{award.year}</div>
            <div class="row-main">
              <h3>{award.title}</h3>
              <p>For {award.work}</p>
              <Show when={award.note}>
                <p class="row-detail">{award.note}</p>
              </Show>
            </div>
          </article>
        )}
      </For>
    </div>
  );
}
