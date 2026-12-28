import { Title } from "@solidjs/meta";
import { For, Show } from "solid-js";
import { mentoring, type Student } from "~/lib/mentoring";
import "./mentoring.css";

export default function Mentoring() {
  // Reusable function to render a section of students
  const renderStudentSection = (title: string, students: Student[] = []) => (
    <section class="section">
      <h2>{title}</h2>
      <div>
        {students.length > 0 ? (
          <For each={students}>
            {(student) => {
              const isCurrent = student.ongoing;

              return (
              <article class="row">
                <div class="row-label">
                  {student.year}
                  <Show when={isCurrent}>
                    <span class="status-current">Current</span>
                  </Show>
                </div>
                <div class="row-main">
                  <h3>{student.title}</h3>
                  <p class="student-name">
                    {student.name}
                    <Show when={student.supervision}>
                      <span class="supervision">, {student.supervision}</span>
                    </Show>
                  </p>
                  <Show when={student.description && student.description.trim().length > 0}>
                    <p>{student.description}</p>
                  </Show>
                  <Show when={student.ongoing && (!student.description || student.description.trim().length === 0)}>
                    <p class="row-detail">Ongoing work</p>
                  </Show>
                </div>
              </article>
              );
            }}
          </For>
        ) : (
          <div class="row">
            <p class="row-label">No student listed yet.</p>
          </div>
        )}
      </div>
    </section>
  );

  return (
    <div>
      <Title>Mentoring - Jean-Romain Luttringer</Title>
      <header class="page-heading">
        <h1>Mentoring</h1>
        <p class="page-summary">
          Current and past student supervision across doctoral, master, and bachelor levels. For TER projects, see the Courses page.
        </p>
      </header>
      
      <div>
        {renderStudentSection("PhD Students", mentoring.phdStudents)}
        {renderStudentSection("Master 2 Students", mentoring.master2Students)}
        {renderStudentSection("Master 1 Students", mentoring.master1Students)}
        {renderStudentSection("Bachelor Students", mentoring.bachelorStudents)}
      </div>
    </div>
  );
}