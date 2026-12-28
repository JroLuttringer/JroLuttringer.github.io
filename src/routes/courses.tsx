import { Title } from "@solidjs/meta";
import { For, Show } from "solid-js";
import { courses, type Course } from "../lib/courses";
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
  <article class="row course-row">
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

    <div class="course-facts">
      <span class="course-level">{props.course.level}</span>
      <span>{roleLabel(props.course.role)}</span>
      <Show when={props.course.volume}>
        <span>{props.course.volume}</span>
      </Show>
    </div>
  </article>
);

export default function Courses() {
  return (
    <div>
      <Title>Courses & Materials - Jean-Romain Luttringer</Title>
      <header class="page-heading">
        <h1>Courses & Materials</h1>
        <p class="page-summary">
          An overview of current and past teachings with access to course material when it is publicly available.
        </p>
      </header>
      
      <section class="section">
        <h2>Current Courses</h2>

        <For each={courses.currentCourses}>
          {(course) => <CourseRow course={course} />}
        </For>
      </section>
      
      <section class="section">
        <h2>Previous Courses</h2>
        <For each={courses.previousCourses}>
          {(course) => <CourseRow course={course} />}
        </For>
      </section>
      
      <section class="section">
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
    </div>
  );
}