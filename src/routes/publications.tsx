import { onCleanup, For, Show } from "solid-js";
import { Page } from "~/components/Page";
import { isShown, query, setQuery, setType, type } from "~/lib/publication-filter";
import { allPublications, allTypes } from "~/lib/publications";
import "./publications.css";

const ME = "Jean-Romain Luttringer";
const types = allTypes.filter((kind) => allPublications.some((pub) => pub.type === kind));
const years = Array.from(new Set(allPublications.map((pub) => pub.year)))
  .sort()
  .reverse();

// "doi" -> "DOI", "preprint" -> "Preprint"...
const linkLabel = (key: string) => (key.charAt(0).toUpperCase() + key.slice(1)).replace(/^doi\b/i, "DOI");

// "Paper of the Year" says more to most people than the name of a conference
const sortAwards = (awards: string[] = []) =>
  [...awards].sort((a, b) => Number(!a.includes("Year")) - Number(!b.includes("Year")));

const Kind = (props: { id: string; label: string }) => (
  <label class={`type-${props.id}`}>
    <input type="radio" name="type" checked={type() === props.id} onChange={() => setType(props.id)} />
    <span>
      <Show when={props.id}>
        <i class="swatch" />
      </Show>
      {props.label} <small>{allPublications.filter((pub) => !props.id || pub.type.id === props.id).length}</small>
    </span>
  </label>
);

export default function Publications() {
  onCleanup(() => {
    setType("");
    setQuery("");
  });
  const shown = () => allPublications.filter(isShown);

  return (
    <Page name="publications" title="Publications" summary="One block per paper. Pick one to jump to it.">
      <div class="filters">
        <fieldset>
          <legend>Show</legend>
          <Kind id="" label="All" />
          <For each={types}>{(kind) => <Kind id={kind.id} label={kind.plural} />}</For>
        </fieldset>
        <input
          class="search"
          type="search"
          placeholder="Title, co-author, venue…"
          aria-label="Search publications"
          value={query()}
          onInput={(event) => setQuery(event.currentTarget.value)}
        />
      </div>

      <For
        each={years.filter((year) => shown().some((pub) => pub.year === year))}
        fallback={<p class="nothing">No paper matches.</p>}
      >
        {(year) => (
          <section class="publication-year" id={`y${year}`}>
            <h2>{year}</h2>
            <div>
              <For each={shown().filter((pub) => pub.year === year)}>
                {(pub) => (
                  <article id={pub.id} class={`publication type-${pub.type.id}`}>
                    <h3>{pub.title}</h3>
                    <p class="authors">
                      <For each={pub.authors}>
                        {(author, i) => (
                          <>
                            {i() > 0 && ", "}
                            {author === ME ? <strong>{author}</strong> : author}
                          </>
                        )}
                      </For>
                    </p>
                    <p class="details">
                      <span class="venue">
                        <i class="swatch" />
                        {pub.venue}
                      </span>
                      <For each={Object.entries(pub.links)}>
                        {([key, url]) => (
                          <a href={url} target="_blank" rel="noopener noreferrer">
                            {linkLabel(key)}
                          </a>
                        )}
                      </For>
                      <For each={sortAwards(pub.awards)}>{(award) => <span class="award">{award}</span>}</For>
                    </p>
                  </article>
                )}
              </For>
            </div>
          </section>
        )}
      </For>
    </Page>
  );
}
