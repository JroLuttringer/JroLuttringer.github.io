import { Title } from "@solidjs/meta";
import SectionNav from "~/components/SectionNav";
import Projects from "~/sections/projects";
import Presentations from "~/sections/presentations";
import Awards from "~/sections/awards";

export default function Research() {
  return (
    <div>
      <Title>Research - Jean-Romain Luttringer</Title>
      <header class="page-heading page-heading-with-nav">
        <h1>Research</h1>
        <p class="page-summary">Funded projects, talks and distinctions. Papers have their own page, Publications.</p>
      </header>

      <SectionNav
        sections={[
          { id: "projects", label: "Projects" },
          { id: "presentations", label: "Presentations" },
          { id: "awards", label: "Awards" },
        ]}
      />

      <Projects />
      <Presentations />
      <Awards />
    </div>
  );
}
