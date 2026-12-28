import { For } from "solid-js";
import { projects } from "~/lib/projects";
import "./projects.css";

// The capital letters of a project's full name spell its acronym: make them stand out.
const AcronymExpansion = (props: { name: string }) => (
  <p class="project-name">
    {props.name.split(/([A-Z]+)/).map((part, i) => (i % 2 ? <b>{part}</b> : part))}
  </p>
);

export default function Projects() {
  return (
    <section id="projects" class="section">
      <h2>Projects</h2>
      <For each={projects}>
        {(project) => (
          <article class="row project">
            <div>
              <h3>{project.acronym}</h3>
              <p class="project-role" classList={{ lead: project.lead }}>{project.role}</p>
            </div>

            <div class="row-main">
              <AcronymExpansion name={project.name} />
              <p>{project.description}</p>

              <dl class="project-facts">
                <div>
                  <dt>Funding</dt>
                  <dd>{project.funding}</dd>
                  <dd>{project.grant}</dd>
                </div>
                <div>
                  <dt>Duration</dt>
                  <dd>{project.duration}</dd>
                </div>
                <div>
                  <dt>Coordinator</dt>
                  <dd>{project.coordinator}</dd>
                </div>
              </dl>

              <div class="links">
                <a href={`https://${project.website}`} target="_blank" rel="noopener noreferrer">
                  {project.website}
                </a>
                <a href={project.slides} target="_blank" rel="noopener noreferrer" title="5-minute presentation slides">
                  Slides
                </a>
              </div>
            </div>
          </article>
        )}
      </For>
    </section>
  );
}
