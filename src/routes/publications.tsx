import { Title } from "@solidjs/meta";
import { createMemo, createSignal, For, Show } from "solid-js";
import { publications } from "~/lib/publications";
import "./publications.css";

const ME = "Jean-Romain Luttringer";

// Order of the types within a year. Each has a --color-pub-<id> in app.css.
const allTypes = [
  { id: "journals", label: "Journal", plural: "Journals" },
  { id: "conferences", label: "International conference", plural: "International conferences" },
  { id: "national_conferences", label: "National conference", plural: "National conferences" },
  { id: "workshops", label: "Workshop", plural: "Workshops" },
  { id: "preprints", label: "Preprint", plural: "Preprints" },
  { id: "thesis", label: "Thesis", plural: "Theses" },
] as const;

type PublicationType = (typeof allTypes)[number];

type Publication = {
  id: string;
  type: PublicationType;
  title: string;
  year: number;
  venue: string;
  editor?: string;
  authors: string[];
  awards?: string[];
  links: Record<string, string>;
};

const allPublications: Publication[] = allTypes.flatMap((type) =>
  (publications[type.id] ?? []).map((pub, i) => ({
    ...pub,
    id: `${type.id}-${i + 1}`,
    type,
    authors: pub.authors ?? [],
    links: pub.links ?? {},
  })),
);

const unique = (values: string[]) => Array.from(new Set(values)).sort();

const types = allTypes.filter((type) => allPublications.some((pub) => pub.type === type));
const venues = unique(allPublications.filter((pub) => pub.type.id !== "thesis" && pub.venue).map((pub) => pub.venue));
const coAuthors = unique(allPublications.flatMap((pub) => pub.authors).filter((author) => author !== ME));

const publicationYears = allPublications.map((pub) => pub.year);
const lastYear = Math.max(...publicationYears);
const firstYear = Math.min(...publicationYears);
const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i);

// "doi" -> "DOI", "preprint" -> "Preprint"...
const linkLabel = (key: string) =>
  (key.charAt(0).toUpperCase() + key.slice(1)).replace(/^doi\b/i, "DOI");

const typeColor = (type: PublicationType) => ({ "--type-color": `var(--color-pub-${type.id})` });

export default function PublicationsPage() {
  // An empty selection means "no filter"
  const [searchQuery, setSearchQuery] = createSignal("");
  const [selectedTypes, setSelectedTypes] = createSignal<string[]>([]);
  const [selectedVenues, setSelectedVenues] = createSignal<string[]>([]);
  const [selectedAuthors, setSelectedAuthors] = createSignal<string[]>([]);
  const [showMoreFilters, setShowMoreFilters] = createSignal(false);

  // Publication hovered or focused in the chart
  const [preview, setPreview] = createSignal<Publication>();

  const toggle = (item: string) => (items: string[]) =>
    items.includes(item) ? items.filter((i) => i !== item) : [...items, item];

  const isFiltered = () =>
    searchQuery().trim() !== "" ||
    selectedTypes().length + selectedVenues().length + selectedAuthors().length > 0;

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedTypes([]);
    setSelectedVenues([]);
    setSelectedAuthors([]);
  };

  const matching = createMemo(() => {
    const query = searchQuery().trim().toLowerCase();
    const allows = (selection: string[], values: string[]) =>
      selection.length === 0 || values.some((value) => selection.includes(value));

    return allPublications.filter(
      (pub) =>
        allows(selectedTypes(), [pub.type.id]) &&
        allows(selectedVenues(), [pub.venue]) &&
        allows(selectedAuthors(), pub.authors) &&
        [pub.title, pub.venue, pub.editor ?? "", ...pub.authors].some((text) =>
          text.toLowerCase().includes(query),
        ),
    );
  });

  const matchingYears = createMemo(() =>
    [...years].reverse().filter((year) => matching().some((pub) => pub.year === year)),
  );

  const FilterChips = (props: {
    title: string;
    items: string[];
    selected: string[];
    onToggle: (item: string) => void;
  }) => (
    <div class="filter-group" role="group" aria-label={props.title}>
      <span class="filter-title">{props.title}</span>
      <div class="chips">
        <For each={props.items}>
          {(item) => (
            <button
              type="button"
              class="chip"
              aria-pressed={props.selected.includes(item)}
              onClick={() => props.onToggle(item)}
            >
              {item}
            </button>
          )}
        </For>
      </div>
    </div>
  );

  return (
    <div>
      <Title>Publications - Jean-Romain Luttringer</Title>
      <header class="page-heading">
        <h1>Publications</h1>
      </header>

      {/* One block per publication, linked to its entry below */}
      <div class="chart" onMouseLeave={() => setPreview(undefined)}>
        <div class="chart-years">
          <For each={years}>
            {(year) => (
              <div class="chart-year">
                <For each={allPublications.filter((pub) => pub.year === year)}>
                  {(pub) => (
                    <Show
                      when={matching().includes(pub)}
                      fallback={<span class="chart-cell filtered-out" />}
                    >
                      <a
                        href={`#${pub.id}`}
                        class="chart-cell"
                        style={typeColor(pub.type)}
                        aria-label={`${pub.title}, ${pub.type.label.toLowerCase()}, ${pub.year}`}
                        onMouseEnter={() => setPreview(pub)}
                        onFocus={() => setPreview(pub)}
                        onBlur={() => setPreview(undefined)}
                      />
                    </Show>
                  )}
                </For>
                <span class="chart-label">{year}</span>
              </div>
            )}
          </For>
        </div>
        <p class="chart-caption" aria-hidden="true">
          <Show when={preview()} fallback="Each block is a publication. Select one to jump to it.">
            {(pub) => <><strong>{pub().title}</strong>, {pub().venue}</>}
          </Show>
        </p>
      </div>

      <div class="filters">
        <div class="chips" role="group" aria-label="Publication types">
          <For each={types}>
            {(type) => (
              <button
                type="button"
                class="chip"
                style={typeColor(type)}
                aria-pressed={selectedTypes().includes(type.id)}
                onClick={() => setSelectedTypes(toggle(type.id))}
              >
                <span class="swatch" />
                {type.plural}
              </button>
            )}
          </For>
        </div>

        <div class="filter-bar">
          <input
            type="search"
            class="search"
            placeholder="Search by title, author, venue..."
            aria-label="Search publications"
            value={searchQuery()}
            onInput={(e) => setSearchQuery(e.currentTarget.value)}
          />
          <button
            type="button"
            class="button"
            aria-expanded={showMoreFilters()}
            onClick={() => setShowMoreFilters(!showMoreFilters())}
          >
            {showMoreFilters() ? "Fewer filters" : "More filters"}
          </button>
          <Show when={isFiltered()}>
            <button type="button" class="button" onClick={resetFilters}>
              Reset
            </button>
          </Show>
        </div>

        <Show when={showMoreFilters()}>
          <FilterChips
            title="Co-authors"
            items={coAuthors}
            selected={selectedAuthors()}
            onToggle={(author) => setSelectedAuthors(toggle(author))}
          />
          <FilterChips
            title="Venues"
            items={venues}
            selected={selectedVenues()}
            onToggle={(venue) => setSelectedVenues(toggle(venue))}
          />
        </Show>
      </div>

      <For
        each={matchingYears()}
        fallback={<p class="row">No publications match these filters.</p>}
      >
        {(year) => (
          <section class="row publication-year">
            <h2>{year}</h2>
            <div>
              <For each={matching().filter((pub) => pub.year === year)}>
                {(pub) => (
                  <article id={pub.id} class="publication" style={typeColor(pub.type)}>
                    <p class="publication-type">
                      <span class="swatch" />
                      {pub.type.label}
                    </p>
                    <h3>{pub.title}</h3>
                    <p class="publication-authors">
                      <For each={pub.authors}>
                        {(author, i) => (
                          <>
                            {i() > 0 && ", "}
                            {author === ME ? <strong>{author}</strong> : author}
                          </>
                        )}
                      </For>
                    </p>
                    <p class="publication-venue">
                      <em>{pub.venue}</em>
                      {pub.editor && `, ${pub.editor}`}
                    </p>
                    <Show when={pub.awards?.length}>
                      <p class="publication-awards">{pub.awards!.join(", ")}</p>
                    </Show>
                    <div class="links">
                      <For each={Object.entries(pub.links)}>
                        {([key, url]) => (
                          <a href={url} target="_blank" rel="noopener noreferrer">
                            {linkLabel(key)}
                          </a>
                        )}
                      </For>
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
