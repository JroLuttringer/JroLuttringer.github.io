import { For, Show } from "solid-js";
import { Entry, External, Page, Section } from "~/components/Page";
import { awards } from "~/lib/about";
import { mentoring, type Student } from "~/lib/mentoring";
import { formatMonth, presentations } from "~/lib/presentations";
import { projects } from "~/lib/projects";
import { period } from "~/lib/text";
import "./research.css";

// The capital letters of a project's name spell its acronym
const Acronym = (props: { name: string }) => (
  <For each={props.name.split(/([A-Z]+)/)}>
    {(part) => (/^[A-Z]+$/.test(part) ? <span class="acronym">{part}</span> : part)}
  </For>
);

// Someone often starts with a Master's project and comes back for a PhD: one entry per
// person, with everything they did, latest first
type Step = Student & { level: string };
const steps: Step[] = [
  ...mentoring.phdStudents.map((student) => ({ ...student, level: "PhD" })),
  ...mentoring.master2Students.map((student) => ({ ...student, level: "Master 2" })),
  ...mentoring.master1Students.map((student) => ({ ...student, level: "Master 1" })),
];
const people = Array.from(new Set(steps.map((step) => step.name))).map((name) => {
  const path = steps.filter((step) => step.name === name);
  return { name, path, current: path.some((step) => step.ongoing) };
});

const People = (props: { label: string; current: boolean }) => (
  <For each={people.filter((person) => person.current === props.current)}>
    {(person, i) => (
      <Entry label={i() === 0 ? props.label : ""} title={person.name}>
        <ol class="path">
          <For each={person.path}>
            {(step) => (
              <li classList={{ ongoing: step.ongoing }}>
                <span class="path-step">{step.level}, {period(step.year)}</span>
                <span>
                  {step.title}
                  <Show when={step.ongoing && step.description}>
                    <br /><span class="muted">{step.description}</span>
                  </Show>
                </span>
              </li>
            )}
          </For>
        </ol>
      </Entry>
    )}
  </For>
);

export default function Research() {
  return (
    <Page name="research" title="Research" summary="Projects, students, talks and awards. Papers have their own page.">
      <Section id="projects" title="Projects">
        <For each={projects}>
          {(project) => (
            <Entry
              id={project.acronym.toLowerCase()}
              label={<strong>{project.acronym}</strong>}
              title={<Acronym name={project.name} />}
            >
              <p>{project.description}</p>
              <p class="muted">
                {project.role}. {project.funding}, {period(project.duration)}.{" "}
                {!project.lead && `Coordinated by ${project.coordinator}. `}
                <span class="grant">{project.grant}</span>
              </p>
              <p class="links">
                <External href={`https://${project.website}`}>{project.website}</External>
                <External href={project.slides}>Slides</External>
              </p>
            </Entry>
          )}
        </For>
      </Section>

      <Section id="students" title="Supervised students">
        <People label="Current" current={true} />
        <People label="Past" current={false} />
      </Section>

      <Section
        id="presentations"
        title="Presentations"
        lead={<>The slides of a paper are with the paper, in <a href="/publications">Publications</a>.</>}
      >
        <For each={[...presentations.scientific, ...presentations.misc]}>
          {(talk) => (
            <Entry label={formatMonth(talk.date)} title={talk.title}>
              <p>{talk.description}</p>
              <p class="muted">{talk.venue}</p>
              <p class="links"><External href={talk.slides}>Slides</External></p>
            </Entry>
          )}
        </For>
      </Section>

      <Section id="awards" title="Awards">
        <For each={awards}>
          {(award, i) => (
            <Entry label={awards[i() - 1]?.year === award.year ? "" : award.year} title={award.title}>
              <p>{award.work}</p>
              <p class="muted">{award.note}</p>
            </Entry>
          )}
        </For>
      </Section>
    </Page>
  );
}
