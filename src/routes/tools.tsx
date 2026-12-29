import { For } from "solid-js";
import { External, Page, Section } from "~/components/Page";
import { tools, type Tool } from "~/lib/content";
import "./tools.css";

const Tools = (props: { tools: Tool[] }) => (
  <div class="tools">
    <For each={props.tools}>
      {(tool) => {
        const actions = [tool.primaryAction, ...(tool.secondaryActions ?? [])];
        return (
          <article>
            <a href={actions[0].href} target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">
              <img src={tool.image} alt="" loading="lazy" />
            </a>
            <h3>{tool.title}</h3>
            <p>{tool.description}</p>
            <p class="links">
              <For each={actions}>{(action) => <External href={action.href}>{action.label}</External>}</For>
            </p>
          </article>
        );
      }}
    </For>
  </div>
);

export default function ToolsPage() {
  return (
    <Page name="tools" title="Tools" summary="Small tools, often because a drawing explains things better than I do.">
      <Section id="useful" title="Some useful">
        <Tools tools={tools.filter((tool) => tool.useful !== false)} />
      </Section>
      <Section id="less-useful" title="Some less useful">
        <Tools tools={tools.filter((tool) => tool.useful === false)} />
      </Section>
    </Page>
  );
}
