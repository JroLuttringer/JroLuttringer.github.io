import { Title } from "@solidjs/meta";
import SectionNav from "~/components/SectionNav";
import { Courses, TerSubjects } from "~/sections/courses";
import Students from "~/sections/students";

export default function Teaching() {
  return (
    <div>
      <Title>Teaching - Jean-Romain Luttringer</Title>
      <header class="page-heading page-heading-with-nav">
        <h1>Teaching</h1>
        <p class="page-summary">Courses, with their material when it is publicly available, and student supervision.</p>
      </header>

      <SectionNav
        sections={[
          { id: "courses", label: "Courses" },
          { id: "ter", label: "TER subjects" },
          { id: "students", label: "Students" },
        ]}
      />

      <Courses />
      <TerSubjects />
      <Students />
    </div>
  );
}
