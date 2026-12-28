# JroLuttringer.github.io

Personal academic website, built with [SolidStart](https://start.solidjs.com) and
published as a fully static site on GitHub Pages.

## Editing the content

- `data/*.yaml`: publications, projects, presentations, courses, mentoring, tools.
  `selected: true` shows a tool on the home page, `home: ...` ties a publication to one of its research questions
- `src/sections/*.tsx`: the sections of the Research, Teaching and About pages.
  Awards, experience, education and activities are written directly there
- `src/routes/*.tsx`: the pages themselves
- `public/images/`: images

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
