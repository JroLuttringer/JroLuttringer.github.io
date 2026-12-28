import { Title } from "@solidjs/meta";
import { For } from "solid-js";
import "./projects.css";

const projects = [
  {
    acronym: "GARDEN",
    name: "leveraGing programmAbility to cReate aDaptive grEen Networks",
    role: "Project Lead",
    lead: true,
    funding: "ANR JCJC Project",
    grant: "ANR-24-CE25-6318",
    description:
      "GARDEN is focused on creating adaptive and energy-efficient network infrastructures through programmable networking technologies.",
    duration: "2024 - 2028",
    coordinator: "Jean-Romain Luttringer",
    website: "garden.icube.unistra.fr",
    slides: "https://seafile.unistra.fr/f/5be29aa827b14d4795d2/",
  },
  {
    acronym: "TURFU",
    name: "Transcending the Usual Rationale for the Future of Ubiquitous NETworks",
    role: "Collaborator",
    lead: false,
    funding: "ANR TSIA Project",
    grant: "ANR-24-IAS1-0001",
    description:
      "TURFU explores novel approaches for next-generation ubiquitous networks, addressing challenges in connectivity, efficiency, and scalability.",
    duration: "2024 - 2028",
    coordinator: "Quentin Bramas",
    website: "turfu.icube.unistra.fr",
    slides: "https://seafile.unistra.fr/f/3e7cd8f6c91544778dfb/",
  },
];

// The capital letters of a project's full name spell its acronym: make them stand out.
const AcronymExpansion = (props: { name: string }) => (
  <p class="project-name">
    {props.name.split(/([A-Z]+)/).map((part, i) => (i % 2 ? <b>{part}</b> : part))}
  </p>
);

export default function Projects() {
  return (
    <div>
      <Title>Projects - Jean-Romain Luttringer</Title>
      <header class="page-heading">
        <h1>Research Projects</h1>
        <p class="page-summary">
          Funded research programs.
        </p>
      </header>

      <For each={projects}>
        {(project) => (
          <article class="row project">
            <div>
              <h2>{project.acronym}</h2>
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
    </div>
  );
}
