import { For, Show } from "solid-js";
import { Entry, External, Page, Section } from "~/components/Page";
import { courses } from "~/lib/content";
import { period, slug } from "~/lib/text";

const LEVELS = ["BUT1", "BUT2", "BUT3", "Master 1", "Master 2"];
const current = [...courses.currentCourses].sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level));

export default function Teaching() {
  return (
    <Page
      name="teaching"
      title="Teaching"
      summary="Courses, with their materials when they’re public, and topics for student projects."
    >
      <Section id="courses" title="Courses and materials">
        <For each={current}>
          {(course, i) => (
            <Entry
              id={slug(course.title)}
              label={current[i() - 1]?.level === course.level ? "" : course.level}
              title={course.title}
            >
              <p>{course.description}</p>
              <p class="muted">
                {course.volume}, {course.role}, since {course.duration.slice(0, 4)}
              </p>
              <Show when={course.materials}>
                <p class="links">
                  <External href={course.materials!}>Course materials</External>
                </p>
              </Show>
            </Entry>
          )}
        </For>
      </Section>

      <Section
        id="ter"
        title="TER subjects"
        lead={
          <>
            Topics I’ve proposed for student research projects (<i lang="fr">travaux d’étude et de recherche</i>).
          </>
        }
      >
        <ul class="plain">
          <For each={courses.terSubjects}>{(subject) => <li>{subject}</li>}</For>
        </ul>
      </Section>

      <Section id="past" title="Past courses">
        <ul class="plain">
          <For each={courses.previousCourses}>
            {(course) => (
              <li>
                {course.title}{" "}
                <span class="muted">
                  {course.level}, {period(course.duration)}
                </span>
              </li>
            )}
          </For>
        </ul>
      </Section>
    </Page>
  );
}
