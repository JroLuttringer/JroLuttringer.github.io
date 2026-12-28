import { For, Show } from "solid-js";
import { mentoring } from "~/lib/mentoring";
import "./students.css";

const students = [
  ...mentoring.phdStudents.map((student) => ({ ...student, level: "PhD" })),
  ...mentoring.master2Students.map((student) => ({ ...student, level: "Master 2" })),
  ...mentoring.master1Students.map((student) => ({ ...student, level: "Master 1" })),
  ...mentoring.bachelorStudents.map((student) => ({ ...student, level: "Bachelor" })),
];

export default function Students() {
  return (
    <section id="students" class="section">
      <h2>Students</h2>
      <For each={students}>
        {(student) => (
          <article class="row row-with-facts">
            <div class="row-label">
              {student.year}
              <Show when={student.ongoing}>
                <span class="status-current">Current</span>
              </Show>
            </div>

            <div class="row-main">
              <h3>{student.title}</h3>
              <p class="student-name">{student.name}</p>
              <Show when={student.description}>
                <p>{student.description}</p>
              </Show>
            </div>

            <div class="row-facts">
              <strong>{student.level}</strong>
              <Show when={student.supervision}>
                <span class="supervision">{student.supervision}</span>
              </Show>
            </div>
          </article>
        )}
      </For>
    </section>
  );
}
