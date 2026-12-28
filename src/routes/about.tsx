import { Title } from "@solidjs/meta";
import SectionNav from "~/components/SectionNav";
import Experience from "~/sections/experience";
import Education from "~/sections/education";
import Activities from "~/sections/activities";

export default function About() {
  return (
    <div>
      <Title>About - Jean-Romain Luttringer</Title>
      <header class="page-heading page-heading-with-nav">
        <h1>About</h1>
        <p class="page-summary">Career, degrees and involvement in the community.</p>
      </header>

      <SectionNav
        sections={[
          { id: "experience", label: "Experience" },
          { id: "education", label: "Education" },
          { id: "activities", label: "Activities" },
        ]}
      />

      <Experience />
      <Education />
      <Activities />
    </div>
  );
}
