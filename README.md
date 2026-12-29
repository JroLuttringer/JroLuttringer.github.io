# JroLuttringer.github.io

Personal academic website, built with [SolidStart](https://start.solidjs.com) and
published as a fully static site on GitHub Pages.

## Editing the content

- `data/*.yaml`: publications, projects, presentations, courses, students, tools, awards, and the About page
- `src/lib/quotes.ts`: what colleagues say
- `src/routes/*.tsx`: the pages, and the texts of the home page (`index.tsx`)
- `src/components/Contact.tsx`: links to profiles
- `public/images/`: images

## The planet

All the pages stand on the same small planet, in `src/world`:

- `geometry.ts`: where each page stands (in degrees), the suns and the life of the second one, the moon, and the camera that turns from one page to another
- `scenes/`: the drawings, as pieces of SVG. `back` is behind the horizon, `front` stands on the ground, and each
  drawing has a version for large screens (`desk`, 1280 wide) and for phones (`phone`, 390 wide)
- `Signposts.tsx`: the links under the drawings
- `HomeNotes.tsx`: the notes of the home page, that open on hover
- `PublicationChart.tsx`: the blocks, drawn from `data/publications.yaml`

A new page needs a view in `geometry.ts` and an entry in `LINKS`, in `src/components/Layout.tsx`.

Adding `src/routes/foo.tsx` is enough to create and prerender the page `/foo`.
When a page moves, add its old address to `redirects` in `app.config.ts`.

## Developing

Requires Node 22 or later.

```bash
npm install
npm run dev
```

## Building and deploying

`npm run build` renders every page to a static HTML file in `.output/public`.

```bash
npm run deploy   # builds, then publishes .output/public to the gh-pages branch
git push         # publishes the sources
```
