# JroLuttringer.github.io

Personal academic website, built with [SolidStart](https://start.solidjs.com) and
published as a fully static site on GitHub Pages.

## Editing the content

- `data/*.yaml`: publications, presentations, courses, mentoring, tools
- `src/routes/*.tsx`: the other pages (home, experience, projects, awards, activities)
- `public/images/`: images

Adding `src/routes/foo.tsx` is enough to create and prerender the page `/foo`.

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
