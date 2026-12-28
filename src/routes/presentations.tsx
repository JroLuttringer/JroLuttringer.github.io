import { Title } from "@solidjs/meta";
import { A } from "@solidjs/router";
import { presentations, formatDate, type Presentation } from "~/lib/presentations";
import "./presentations.css";


export default function PresentationsPage() {
  const PresentationCard = (props: { presentation: Presentation }) => {
    const { presentation } = props;
    
    return (
      <article class="row">
        <div class="row-label">
          <p>{formatDate(presentation.date)}</p>
          <p>{presentation.venue}</p>
        </div>
        <div class="row-main">
          <h3>{presentation.title}</h3>
          <p>{presentation.description}</p>
          <div class="links">
          <a
            href={presentation.slides}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Slides
          </a>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div>
      <Title>Presentations - Jean-Romain Luttringer</Title>
      <header class="page-heading">
        <h1>Presentations</h1>
        {/* <p class="page-summary">
          Standalone talks and seminar interventions, organized as a compact record of dates, venues, and supporting slides.
        </p> */}
      </header>
      
      <div class="presentations-note">
        <p>
          This page contains standalone presentations. 
          For slides related to scientific papers, please visit the{" "}
          <A href="/publications">Publications</A> section. 
          For project presentation slides, please visit the{" "}
          <A href="/projects">Projects</A> section.
        </p>
      </div>

      {/* Scientific Presentations */}
      <section class="section">
        <h2>Scientific Presentations</h2>
        <div>
          {presentations.scientific.map((presentation) => (
            <PresentationCard presentation={presentation} />
          ))}
        </div>
      </section>

      {/* Miscellaneous Presentations */}
      <section class="section">
        <h2>Miscellaneous Presentations</h2>
        <div>
          {presentations.misc.map((presentation) => (
            <PresentationCard presentation={presentation} />
          ))}
        </div>
      </section>
    </div>
  );
}
