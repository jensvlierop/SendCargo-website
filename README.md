# SendCargo website

The public website of SendCargo, in English (`/`) and Arabic (`/ar/`). It is built with [Astro](https://astro.build) into plain files, so any web host can serve it. It has no database, no cookies and no trackers.

This repository is public. Keep internal plans, research and contact lists out of it.

## Run it

You need Node.js 22.23.4 or newer.

| Command | Use |
|---|---|
| `npm install` | Once |
| `npm run dev` | The website on http://localhost:4321, which follows your changes |
| `npm run build` | Checks the types and writes the website to `dist` |
| `npm test` | Builds the website and tests it in a browser. If Playwright finds no browser, set `CHROME` to one that is installed |
| `npm run check:launch` | Says what is missing before the website can go live |
| `node scripts/hosting.mjs check` | Used by the button **Upload website** on GitHub, which puts the website on the hosting. See "The hosting" in the guide |
| `node scripts/scenes.mjs` | Renews the pictures that stand in for the 3D, after a change of a story |
| `node scripts/look.mjs /ship/ /ar/ --width 390` | Pictures of pages, in `test-results/look` |

## Where things are

| Place | What |
|---|---|
| `src/site.config.ts` | The web address, where the forms go, the company details, and whether search engines may show the website |
| `hosting.json` | Which server and folder the website is uploaded to. The password is in the secrets on GitHub |
| `src/content` | All texts, English and Arabic next to each other. The pages for customers, services and members are in `src/content/topics` |
| `src/pages/[...lang]` | One file for each page, used for both languages. `[topic].astro` makes all pages in `src/content/topics` |
| `src/components` | The parts of the pages: the opening, the steps, the route explorer, the load planner, the forms and others |
| `src/lib` | The languages and pages, the rules behind the load planner, the 3D load and the 3D stories (`scenes`) |
| `src/assets/photos` | The photos. `src/lib/images.ts` says who made them |
| `art` | Scripts that give a photo our colors and work out how clear it may be behind words |
| `src/styles/design-system.css` | An unchanged copy of the SendCargo design system. `controls.css` holds everything somebody can press, fill in or choose, `icons.css` the extra icons, `plan.css` the maps, and `site.css` the rest |

Read [docs/guide.md](docs/guide.md) before you change a text, a figure or a picture, and before the launch.
