# JroLuttringer.github.io

Personal academic website, built with [SolidStart](https://start.solidjs.com) and
published as a fully static site on GitHub Pages.

## Editing the content

- `data/*.yaml`: publications, projects, presentations, courses, students (`mentoring.yaml`), tools, awards, quotes, and
  the About page
- `src/routes/index.tsx`: the texts of the home page
- `src/components/Contact.tsx`: email address and links to profiles
- `public/images/`: images

The types of the data are in `src/lib/`.

Adding `src/routes/foo.tsx` is enough to create and prerender the page `/foo`. It also needs a view in
`src/world/views.ts`, a scene in `src/world/scenes.ts` and an entry in `LINKS`, in `src/components/Layout.tsx`.
When a page moves, add its old address to `redirects` in `app.config.ts`.

## The planet

All the pages stand on the same small planet, and changing page turns it. Everything is in `src/world/`:

| To change...                                   | Look at                                |
| ---------------------------------------------- | -------------------------------------- |
| where things stand, the links under a drawing  | `scenes.ts`: change an `x`, that's all |
| what an object looks like                      | `objects/*.svg`                        |
| the drawing of the home page                   | `home/*.svg`                           |
| the notes of the home page                     | `HomeNotes.tsx`                        |
| the messages that travel on the home page      | `data-*` in `home/*.svg`, `packets.ts` |
| the blocks of the publications                 | `PublicationChart.tsx`                 |
| where a page is on the planet, the sky colours | `views.ts`                             |
| the life of the second sun                     | `star.ts`                              |
| how the planet turns                           | `camera.ts`                            |
| flames, lights, arms of the tower...           | `animations.css`                       |

Every drawing has two versions: `desk`, 1280 wide, and `phone`, 390 wide, for windows under 1000 pixels.
The SVG files open in a browser or in a drawing tool.

## Developing

Requires Node 22 or later.

```bash
npm install
npm run dev
npm run check    # types and formatting
npm run format   # fixes the formatting
```

## Building and deploying

`npm run build` renders every page to a static HTML file in `.output/public`.

```bash
npm run deploy   # checks, builds, then publishes .output/public to the gh-pages branch
git push         # publishes the sources
```
