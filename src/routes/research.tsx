import { For, Show } from "solid-js";
import { Entry, External, Page, Section } from "~/components/Page";
import { awards, presentations, projects } from "~/lib/content";
import { students } from "~/lib/students";
import { month, period } from "~/lib/text";
import "./research.css";

// The capital letters of a project's name spell its acronym
const Acronym = (props: { name: string }) => (
  <For each={props.name.split(/([A-Z]+)/)}>
    {(part) => (/^[A-Z]+$/.test(part) ? <span class="acronym">{part}</span> : part)}
  </For>
);

// The path of each student: one stop per step
const Students = (props: { label: string; current: boolean }) => (
  <For each={students.filter((student) => student.current === props.current)}>
    {(student, i) => (
      <Entry label={i() === 0 ? props.label : ""} title={student.name}>
        <ol class="path">
          <For each={student.steps}>
            {(step) => (
              <li classList={{ ongoing: step.ongoing }}>
                <span class="path-step">
                  {step.level}, {period(step.year)}
                </span>
                <span>
                  {step.title}
                  <Show when={step.ongoing && step.description}>
                    <br />
                    <span class="muted">{step.description}</span>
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
        <Students label="Current" current={true} />
        <Students label="Past" current={false} />
      </Section>

      <Section
        id="presentations"
        title="Presentations"
        lead={
          <>
            The slides of a paper are with the paper, in <a href="/publications">Publications</a>.
          </>
        }
      >
        <For each={presentations}>
          {(talk) => (
            <Entry label={month(talk.date)} title={talk.title}>
              <p>{talk.description}</p>
              <p class="muted">{talk.venue}</p>
              <p class="links">
                <External href={talk.slides}>Slides</External>
              </p>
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
