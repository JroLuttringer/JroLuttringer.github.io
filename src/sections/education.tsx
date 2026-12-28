import { For } from "solid-js";

const degrees = [
  { year: "2019-2022", title: "PhD in Computer Science", detail: "University of Strasbourg" },
  {
    year: "2019",
    title: "MSc in Computer Networks and Embedded Systems",
    detail: "University of Strasbourg, with high honors",
  },
  {
    year: "2017",
    title: "BSc in Mathematics and Computer Science",
    detail: "University of Strasbourg, with honors",
  },
];

export default function Education() {
  return (
    <section id="education" class="section">
      <h2>Education</h2>
      <For each={degrees}>
        {(degree) => (
          <article class="row">
            <div class="row-label">{degree.year}</div>
            <div class="row-main">
              <h3>{degree.title}</h3>
              <p>{degree.detail}</p>
            </div>
          </article>
        )}
      </For>
    </section>
  );
}
