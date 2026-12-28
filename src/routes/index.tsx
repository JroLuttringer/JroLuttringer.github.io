import { Title } from "@solidjs/meta";
import { A } from "@solidjs/router";
import { createSignal, For, Show } from "solid-js";
import { projects } from "~/lib/projects";
import { allPublications } from "~/lib/publications";
import { tools } from "~/lib/tools";
import "./index.css";

// Marked "selected: true" in data/publications.yaml and data/tools.yaml
const selectedPapers = allPublications.filter((pub) => pub.selected).sort((a, b) => b.year - a.year);
const selectedTools = tools.filter((tool) => tool.selected);

// Shown next to the email buttons
const profiles = [{ label: "ORCID", href: "https://orcid.org/0000-0002-1809-7723" }];

export default function Home() {
  const [emailRevealed, setEmailRevealed] = createSignal(false);
  const emailAddress = () => {
    const user = ["jr", ".", "luttringer"].join("");
    const domain = ["unistra", ".", "fr"].join("");
    return `${user}@${domain}`;
  };
  const obfuscatedEmail = () => ["jr", "[dot]", "luttringer", "[at]", "unistra", "[dot]", "fr"].join(" ");

  const revealEmail = () => setEmailRevealed(true);
  const openEmail = () => {
    setEmailRevealed(true);
    window.location.href = `mailto:${emailAddress()}`;
  };

  return (
    <div>
      <Title>Jean-Romain Luttringer - Academic Portfolio</Title>

      <header class="profile">
        <img
          src="/images/jro-pic.jpg"
          alt="Jean-Romain Luttringer"
          class="profile-photo"
          width="270"
          height="270"
        />
        <div>
          <h1>Jean-Romain Luttringer</h1>
          <p class="profile-role">Assistant Professor at the University of Strasbourg</p>
          <p class="profile-affiliation">
            <span>IUT Robert Schuman, CS Department</span>
            <span>ICube Laboratory, Network Research Group</span>
          </p>
          <div class="profile-contact">
            <button type="button" class="button button-primary" onClick={openEmail}>
              Email me
            </button>
            <Show
              when={emailRevealed()}
              fallback={
                <button type="button" class="button" onClick={revealEmail}>
                  Show address
                </button>
              }
            >
              <p class="contact-address" aria-label="Email address">
                {obfuscatedEmail()}
              </p>
            </Show>
            <For each={profiles}>
              {(profile) => (
                <a class="profile-link" href={profile.href} target="_blank" rel="me noopener noreferrer">
                  {profile.label}
                </a>
              )}
            </For>
          </div>
          <p class="biography">
            My work focuses on <strong>routing and network discovery</strong>, from inter-domain routing to intra-domain traffic
            engineering, programmable networks and Internet topology discovery. My courses cover computer networks, routing protocols,
            software development, CI/CD, and network programming.
          </p>
        </div>
      </header>

      <section class="row home-row">
        <h2>What colleagues say</h2>
        <div class="reviews">
          <figure>
            <blockquote>“Sometimes has intuitions that can sometimes prove useful”</blockquote>
            <figcaption>Very esteemed colleague</figcaption>
          </figure>
          <figure>
            <blockquote>“Almost as competent as he is funny”</blockquote>
            <figcaption>Esteemed colleague</figcaption>
          </figure>
          <figure>
            <blockquote>“Just shy of being interesting”</blockquote>
            <figcaption>Very esteemed colleague</figcaption>
          </figure>
          <figure>
            <blockquote>“You’re the only one working around here”</blockquote>
            <figcaption>W. (context irrelevant)</figcaption>
          </figure>
          <figure>
            <blockquote>“You’re the best colleague-type human in the entire universe”</blockquote>
            <figcaption>W. (he’s a fan)</figcaption>
          </figure>
        </div>
      </section>

      <section class="row home-row">
        <div class="home-label">
          <h2>Selected papers</h2>
          <A href="/publications">All publications</A>
        </div>
        <div class="home-papers">
          <For each={selectedPapers}>
            {(paper) => (
              <article>
                <h3>
                  <A href={`/publications#${paper.id}`}>{paper.title}</A>
                </h3>
                <p>
                  {paper.venue}, {paper.year}
                  <Show when={paper.awards?.length}>
                    <strong class="home-awards">{paper.awards!.join(", ")}</strong>
                  </Show>
                </p>
              </article>
            )}
          </For>
        </div>
      </section>

      <section class="row home-row">
        <div class="home-label">
          <h2>Projects</h2>
          <A href="/research">All research</A>
        </div>
        <div class="home-projects">
          <For each={projects}>
            {(project) => (
              <article>
                <h3>
                  <a href={`https://${project.website}`} target="_blank" rel="noopener noreferrer">
                    {project.acronym}
                  </a>
                  <span class="home-note">
                    {project.funding}, {project.role.toLowerCase()}
                  </span>
                </h3>
                <p>{project.summary}</p>
              </article>
            )}
          </For>
        </div>
      </section>

      <section class="row home-row">
        <div class="home-label">
          <h2>Tools</h2>
          <A href="/tools">All tools</A>
        </div>
        <div class="home-tools">
          <For each={selectedTools}>
            {(tool) => (
              <article>
                <img src={tool.image} alt="" />
                <div>
                  <h3>
                    <a href={tool.primaryAction!.href} target="_blank" rel="noopener noreferrer">
                      {tool.title}
                    </a>
                  </h3>
                  <p>{tool.summary ?? tool.description}</p>
                </div>
              </article>
            )}
          </For>
        </div>
      </section>
    </div>
  );
}
