import { For, Show } from "solid-js";
import { courses, type Course } from "~/lib/courses";
import "./courses.css";

const roleLabel = (role: string) => {
  switch (role) {
    case "coordinator":
      return "Coordinator";
    case "co-coordinator":
      return "Co-coordinator";
    default:
      return "Instructor";
  }
};

const CourseRow = (props: { course: Course }) => (
  <article class="row row-with-facts">
    <div class="row-label">{props.course.duration}</div>

    <div class="row-main">
      <h3>{props.course.title}</h3>
      <Show when={props.course.description}>
        <p>{props.course.description}</p>
      </Show>
      <Show when={props.course.materials}>
        <div class="links">
          <a href={props.course.materials} target="_blank" rel="noopener noreferrer">Materials</a>
        </div>
      </Show>
    </div>

    <div class="row-facts">
      <strong>{props.course.level}</strong>
      <span>{roleLabel(props.course.role)}</span>
      <Show when={props.course.volume}>
        <span>{props.course.volume}</span>
      </Show>
    </div>
  </article>
);

export function Courses() {
  return (
    <section id="courses" class="section">
      <h2>Courses</h2>
      <For each={courses.currentCourses}>
        {(course) => <CourseRow course={course} />}
      </For>

      <details class="previous-courses">
        <summary>Previous courses ({courses.previousCourses.length})</summary>
        <For each={courses.previousCourses}>
          {(course) => <CourseRow course={course} />}
        </For>
      </details>
    </section>
  );
}

export function TerSubjects() {
  return (
    <section id="ter" class="section">
      <h2>TER Subjects</h2>
      <p class="section-summary">
        Research-oriented project topics proposed for supervised TER work.
      </p>

      <ul class="ter-list">
        <For each={[...courses.terSubjects.column1, ...courses.terSubjects.column2]}>
          {(subject) => <li>{subject}</li>}
        </For>
      </ul>
    </section>
  );
}
