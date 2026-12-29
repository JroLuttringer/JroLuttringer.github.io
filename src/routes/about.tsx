import { For } from "solid-js";
import { Contact, Portrait } from "~/components/Contact";
import { Entry, Page, Section } from "~/components/Page";
import { about, type Line } from "~/lib/content";
import "./about.css";

const Lines = (props: { lines: Line[] }) => (
  <For each={props.lines}>
    {(line) => (
      <Entry label={line.when} title={line.title}>
        {line.text && <p>{line.text}</p>}
      </Entry>
    )}
  </For>
);

export default function About() {
  return (
    <Page name="about" title="About" summary="Experience, education and community work.">
      <div class="identity">
        <Portrait />
        <div>
          <p>Assistant professor in the Networks team of the ICube lab, University of Strasbourg.</p>
          <Contact />
        </div>
      </div>
      <Section id="experience" title="Experience" lead="All at the University of Strasbourg, in the ICube lab.">
        <Lines lines={about.experience} />
      </Section>
      <Section id="education" title="Education" lead="At the University of Strasbourg.">
        <Lines lines={about.education} />
      </Section>
      <Section id="activities" title="Community">
        <Lines lines={about.community} />
      </Section>
    </Page>
  );
}
