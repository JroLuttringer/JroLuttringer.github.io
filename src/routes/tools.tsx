import { Title } from "@solidjs/meta";
import { For, Show } from "solid-js";
import { tools } from "~/lib/tools";
import "./tools.css";


const categoryOrder = [
  "Teaching Tools",
  "Interactive Visualizations",
  "Research Software",
  "Experimental / Random",
] as const;

export default function Tools() {
  const toolsByCategory = tools.reduce<Record<string, typeof tools>>((acc, tool) => {
    const key = tool.category || "Experimental / Random";

    if (!acc[key]) {
      acc[key] = [];
    }

    acc[key].push(tool);
    return acc;
  }, {});

  const categories = [
    ...categoryOrder.filter((category) => toolsByCategory[category]?.length),
    ...Object.keys(toolsByCategory).filter((category) => !categoryOrder.includes(category as (typeof categoryOrder)[number])),
  ];

  return (
    <div>
      <Title>Tools - Jean-Romain Luttringer</Title>
      <header class="page-heading">
        <h1>Tools</h1>
        <p class="page-summary">
          Small, practical pieces of software for teaching, experimentation, and network research.
        </p>
      </header>

      <For each={categories}>
        {(category) => (
          <section class="section">
            <h2>{category}</h2>

            <div>
              <For each={toolsByCategory[category] ?? []}>
                {(tool) => (
                  <article class="row tool-entry">
                    <div class="tool-image">
                      <img src={tool.image} alt={tool.alt} loading="lazy" />
                    </div>
                    <div class="row-main">
                      <h3>{tool.title}</h3>
                      <p>{tool.description}</p>
                      <Show when={tool.focus?.length > 0}>
                        <p class="row-detail">{tool.focus.join(", ")}</p>
                      </Show>
                      <div class="links">
                        <Show when={tool.primaryAction?.href && tool.primaryAction?.label}>
                          <a href={tool.primaryAction!.href} target="_blank" rel="noopener noreferrer">
                            {tool.primaryAction!.label}
                          </a>
                        </Show>
                        <For each={tool.secondaryActions ?? []}>
                          {(action) => (
                            <a href={action.href} target="_blank" rel="noopener noreferrer">
                              {action.label}
                            </a>
                          )}
                        </For>
                      </div>
                    </div>
                  </article>
                )}
              </For>
            </div>
          </section>
        )}
      </For>
    </div>
  );
}