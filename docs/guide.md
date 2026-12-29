# Guide to the website

## The pages

Each page is for one kind of visitor and ends in one way to reach SendCargo.

| Page | For | Form |
|---|---|---|
| Home | Everybody. The visitor fills in a route, or goes to the page for their company | A short price form that goes on in the quote form |
| Ship with us | Customers in general | Quote |
| European exporters, Saudi importers, Saudi exporters | One kind of customer each | Quote |
| Projects and events | Contractors, stand builders and suppliers with a fixed date | Plan back from a date |
| Sea, Road, Air, Customs clearance, Storage, Shared containers | Visitors who look for one service | Quote |
| Industries | Six sectors, each with a button to a quote with the goods filled in | Quote |
| Join the network | Companies in logistics in general | Leads to the four pages below |
| Carriers, Warehouses, Agents, Customs brokers | One kind of member each | One of their own |
| Partners | Ports, trade organisations, banks, technology companies and others | Start a conversation |
| The platform, Saudi Arabia, About | Everybody who wants to know more | Links to the forms |
| Contact, Privacy notice | All other questions, and what happens with personal details | Message |

### One shape for every page

Every page is told in the same way, so that a visitor learns it once. Keep it, also when a new idea is nice:

1. **One opening** (`Opening.astro`): a photo to every edge, one large title, one sentence and one button. The menu lies over it. The home page has a short price form in the place of the button.
2. **Two to five parts**, chosen from the list below. A part is a title, at most one paragraph and one thing to look at.
3. **One tool at most** (load planner, delivery terms, papers, route map) **and one 3D part at most.** The load planner counts as both.
4. **The last step** over a photo: the form of the page (`Ask.astro`), or a button to it (`End.astro`).

| Part | Use it for |
|---|---|
| `Beside.astro` | One text beside one photo that fills half of the screen. `flip` puts the photo at the end; let the sides change on a page |
| `Points.astro` | Three to six things to say, beside a photo or under each other |
| `Steps.astro` | Something that happens in order. The picture stays in view and changes with the steps: `imgs` for a photo each, `scene` for a 3D story. `wide` gives the story the whole screen, for the home page and the platform only |
| `Cards.astro` | Links to other pages: photos edge to edge, with a name on each |
| `faq` in `Blocks.astro` | Questions. A small fact that needs no part of its own goes here |

The six sectors on Industries are the exception: six times the same part, with links to each at the top. A test checks the shape of every page.

The pages for customers, services, members and partners are built from these parts:

- The texts are in `src/content/topics`. A page is a list of blocks, and `types.ts` says which blocks exist.
- `src/content/topics/index.ts` gives each page its photos (`img` for the opening, `end` for the last step) and its form.
- To add a page: add its name to the right list in `src/lib/lang.ts`, write the text in both languages and add a line in `index.ts`. The menu, the bottom of the page and the tests follow by themselves.

## The parts to play with

| Part | Where | What it needs |
|---|---|---|
| Follow one container | Home | `Steps.astro` with the story `journey`. The container goes from a plan in thin lines to real yellow steel while the visitor scrolls, and a row of links goes to each step. The page scrolls as usual. Without 3D there is a picture for each step |
| Route map | Carriers | `Explorer.astro` with `src/content/map.json`. Each part has a button that fills in the form |
| Load planner | Ship, sea, road, shared containers | `src/lib/load.ts` holds the sizes and the most pallets for each container. It is a first guide, and says so. The load is shown in 3D (`src/lib/box3d.ts`) and can be turned by hand. Without 3D it is a drawing |
| Delivery terms | European exporters | Incoterms 2020, in `src/content/interactive.ts`. The six parts of the way stand above their words in 3D: what the seller arranges is real, the rest is a plan. Without 3D only the words are there |
| Papers to tick | Importers, Saudi exporters, customs | A list in the text of the page. Nothing is kept or sent |
| Boxes packed loosely or tightly | Air freight | `src/lib/scenes/air.ts`, with the sizes in `PACKS` and the rule of 167 kilos in `src/lib/load.ts`. It packs itself once, then the visitor chooses |
| A pallet in the warehouse | Storage | `src/lib/scenes/storage.ts`. It follows the five steps beside it |
| A steel building that goes back to the factory | Projects | `src/lib/scenes/building.ts`. It follows the five steps of the plan, from the last day to the first |
| The trade in containers | Saudi Arabia | `Stacks.astro`. One container for each billion euros of `FLOWS` in `src/content/saudi.ts` |
| Pictures of the platform | The platform | `Tour.astro`, one for each kind of user |
| The plan for one company | The platform | `PlanFor.astro`. Choose a company: its own work stays solid and the rest becomes an outline. It works without a script. The words are in `src/content/plan.ts` |

## Texts

- English and Arabic stand next to each other in `src/content`. Change both. The type check fails when a part is missing in one language.
- Write the Arabic from the meaning, not word by word. Digits are 0 to 9 in both languages.
- Write plain, short sentences. Use the words of the platform: carrier, customs broker, booking, quote.
- Say only what is true and confirmed today. Numbers of customers, carriers, offices or shipments, payment terms and licences need a confirmation from the owner first.
- The platform works out where a shipment probably is. Don’t call that live tracking.
- Each figure about Saudi Arabia has a source in `src/content/saudi.ts`. Change the figure and the source together. The containers on that page follow `FLOWS` in the same file. After a change, renew their picture. SendCargo is independent of Vision 2030: keep the line that says so, and don’t use its logo.

## Look

This look is for promotion: the website, presentations and posts. The platform keeps its own, calmer look.

- `design-system.css` and `fonts` are copies: replace them as a whole. The design system has a part Promotion with the same elements and rules as this website. Change a rule in both. Put changes for the website in `controls.css` (what somebody can press or fill in), `site.css` (the parts of a page) and `plan.css` (blueprints, maps, codes and the plan). Do not add a style for one page: use a part that exists.
- **One idea: a green world in which the load is yellow.** Photos are colored green and dark, and keep only their yellow. In 3D the plan is a thin mint line and the load is yellow steel.
- Photos go to the edge of the screen, large and without a frame. White words on a photo are for the opening, the links to other pages and the last step. There the whole photo lies half clear over dark green (`veil`), never in a gradient, so that the words have enough contrast. A test measures it.
- White for reading. Near-black green (`--paper`) with its fine grid for 3D, maps, tools and the bottom of the page. No other colored grounds.
- Every corner is sharp and whole. Only a radio button and a loading ring are round.
- Readex Pro for titles (display, title and heading) and IBM Plex Sans Arabic for all other text (lead, body, strong, label and caption), in both languages. These eight roles are all there is. Write `font: var(--sc-title)`, never a size of your own. The class `sc-promo` on the page chooses the sizes for promotion, and Arabic gets its own. The names on a small map are the one exception. A test checks it. No outlined words, no text that stands on its side.
- Thin lines of one pixel (`--rule`, `--edge`) separate things that belong together. No shadows and no loose cards.
- Yellow (`--accent`) is for the one button that matters most, what you have chosen, and the load or the route in a picture. On white, yellow is a surface with dark words on it, never a word or a thin line. It is not the color of a place.
- Movement answers something that the visitor does, brings a new part of the page in quietly, or shows a route or a load. The page always scrolls as usual, and 3D follows it. Everything stands still for somebody who asked their computer for less motion.
- Use start and end in the styles, never left and right. Only maps keep their direction. Some photos are mirrored in Arabic.
- Look at each change at 1440 and 390 pixels, in both languages: `node scripts/look.mjs`.

## Recurring elements

Three quiet things come back through the whole website. Don’t add others.

- **The route line** (`sc-way` in the design system): a thin straight line with square stops. Solid is done, yellow is now, open is still to come. It stands beside the steps of a page, under the 3D story on the home page and the platform, above the questions of a form, and at the last step of a page with the codes of two places. Use it only for a real order or route, one in a view, and never through words.
- **The fine grid** (`--net`): a quiet ground for dark parts only.
- **Codes of places**: small names on a route or a map.

## Blueprints, maps and codes

| Part | Use it for | How |
|---|---|---|
| Blueprint | The plan of a container that becomes a real one. It lives in the 3D stories and nowhere else on this website | `src/lib/scenes/container.ts` |
| Network plan | Saudi Arabia. Coast lines without borders, square stops, dotted for what can come, yellow for what is done | `NetPlan.astro`. `ways` go from place to place, dotted, or yellow with `done` |
| Code of a place | A small mark on a map, beside the name: RTM Rotterdam. Without the name only at the ends of the route line in the last step, where it is decoration | `codes` in `src/content/common.ts`: the last three letters of the official UN/LOCODE |

## Controls

Use the controls that exist, so that the same thing looks and works the same on every page. All of them work with the keyboard, and are at least 44 pixels high.

| Control | Use it for | How it works |
|---|---|---|
| `Button.astro` | An action or the next page | The part with the words is solid, the part with the arrow is an outline that becomes solid when you point at it. It turns into a wheel while something is sent. One yellow button for each view, the others are green, white or a line |
| A field, in `Form.astro` | Something to write | The question stands large in the empty field and moves up when you start. It gets a tick when the answer is good, and says below it what is wrong. An icon goes with each question, in `ICONS` in `src/content/form.ts` |
| `Way.astro` | From and to | Two fields that belong together, with a button that swaps them and a list of places. Other places can be written too |
| `Choice.astro` | One of a few, or several | One of a few is a bar with a part that slides. Several are cells to tick, which turn solid |
| Slider and switch, in `Load.astro` | A number that needs no precision, on or off | The slider has a minus and a plus, because sliding is hard on a phone |
| Steps of a form | Two or three steps | The route line, with a stop for each step |

## Movement and 3D

Movement is quiet, and happens once. `src/lib/motion.ts` decides what moves and `site.css` how:

- The words of the large title in an opening appear close after each other, almost in place.
- Each kind of part has its own small movement: a title rises a few pixels, a text only appears, a row in a list is drawn along its line, a large figure comes into focus, tiles appear one after the other, and a picture of the platform rises a little.
- A photo appears and settles, or opens slightly from the middle of the page when it stands on the other side. Large photos drift a little slower than the page, and the photo of the last step moves slowly away.
- Keep them small: at most 10 pixels, and about one second. If somebody notices the movement before the content, it is too much.
- A photo beside steps changes when the next step comes into view.

New parts take part by themselves when they use the existing classes. Don’t let forms, tools, menus or steps beside a picture move in, because people use those. Whatever is on the screen when the page opens stands there at once, and so does everything without a script, in print and for somebody who asked for less motion.

All 3D loads after the page itself, and only when somebody comes near it. A computer without a graphics card gets the picture, because 3D would make the page slow. Add `#3d` to the address to see it there too.

### 3D stories

Rules for 3D on a page:

- At most one 3D part on a page, and only when it explains something that a photo can’t. The load planner counts as one.
- It looks real: real sizes, worn paint, wood, steel and shadows. Thin lines are the plan, and steel and wood are the real thing. No loose decoration.
- A picture stays in the page. It shows until the 3D runs, and for somebody without 3D or with less motion. So the text must make sense without the 3D.

| Story | Page | Shows |
|---|---|---|
| `journey` | Home | One container: the plan, loaded, on the crane, on the ship, on the truck, seen through at customs, open at the door |
| `plan` | The platform | The plan that becomes a container, part by part |
| `check` | Customs clearance | The container is checked and opened |
| `file` | Customs brokers | The same container as a plan and as real steel, as papers and goods have to match |
| `lift` | Agents | A plan becomes a container on a crane, and then stands open |
| `grow` | Partners | A plan that is built part by part and goes to sea |
| `storage` | Storage | A pallet in the warehouse |
| `building` | Projects | A steel building that goes back to the factory |
| `order` | Saudi importers | The goods, by sea or by air, loaded, seen through, and at the door |
| `tank` | Saudi exporters | A tank container, from plan to steel, with the liquid inside |
| `truck` | Carriers | A truck: the plan, the cab, the trailer, and with the load on the road |
| `dock` | Warehouses | A truck at a dock, and the goods in the racks |
| `yard` | Join the network | A warehouse, a gate, a truck, a crane and a ship become real one by one |
| `chain` | European exporters | The six parts of the way, above the delivery terms |
| `stacks` | Saudi Arabia | The trade in both directions, in containers |
| `air` | Air freight | Boxes packed loosely or tightly, in `Scene.astro` |

`src/lib/kit3d.ts` holds what all 3D shares: light, floor, paint, wood and pallets. `models.ts` holds the truck, warehouse, gate, crane, ship, plane and racks: each `Thing` can be a plan, real, or something in between. The stories about one container are in `src/lib/scenes/container.ts`, those with trucks and buildings in `world.ts`, and the others have a file of their own. A story says how everything stands at a moment `t`: 0 is the first step, 1 the second. `show.ts` plays it. To add one, write the scene, add its name to `src/lib/scenes/index.ts` and give a block with steps `scene: "name"`.

After a change of a story, renew its pictures: build, start `npm run preview`, run `node scripts/scenes.mjs journey` and build again. `chain` has no picture.

## Photos

The photos in `src/assets/photos` come from [Unsplash](https://unsplash.com/license), whose licence allows use on a business website without asking. `src/lib/images.ts` holds the name of each maker. The page About shows them, and the bottom of each page says that the photos show the work in general and not our own ships, trucks or buildings.

To add or replace one:

1. Choose a real photo with one clear subject, in calm colors. No drawings, no pictures made by a computer, and nothing from Unsplash+, which has another licence.
2. Leave out people who can be recognised, unless they gave SendCargo permission, and photos in which the name of another company is the first thing you see. Leave out religious places, the royal family and emblems.
3. Give it the colors of the others with `python art/grade.py`, which also saves it as WebP in `src/assets/photos`. Add a line with the maker to `src/lib/images.ts`, with the `veil` that `python art/veil.py` prints. `turns` allows it to be mirrored behind an Arabic title. Don’t use that for a place or for words.
4. When it stands next to a text instead of behind a title, describe in `alt` what it shows, in both languages.

Photos of our own work are better than any of these. Replace them as soon as there are some.

`rotterdam` and `jeddah` are photos from space, made by the European satellite Sentinel-2. They are free, but the line “Contains modified Copernicus Sentinel data” on the page About has to stay.

## The route map

`src/content/map.json` holds the places and the example routes. The coast in `coast.json` comes from Natural Earth (public domain). To add a route, take the points from `wayOf` in `src/core/geo.ts` of the platform, subtract 1400 from x and 560 from y, and add the names of the places to `src/content/common.ts`.

## Pictures of the platform

They are in `src/assets/screens`, one for each language, and show the demo of the platform with sample data. To renew them: start the platform with `npm run try`, take the page at 1180 pixels wide (390 for a phone) and double sharpness, close an announcement at the top first, and save it as WebP under the same name. Never use a picture with details of a real customer.

`node scripts/share.mjs` draws the pictures that show when somebody shares a link.

## Forms

Which questions each form asks is in `src/content/form.ts`. Ask only what somebody needs to call back with an answer. A link can fill in a form: `/ship/?from=Rotterdam&to=Riyadh&goods=Machinery#form`.

`src/site.config.ts` decides where the answers go.

| Filled in | What happens |
|---|---|
| `formUrl` | The answers go there as JSON, with the name of the form and the page. This is the best way: the visitor stays on the page. The receiver must allow requests from the website and should limit how many it accepts |
| Only `email` or `whatsapp` | The visitor’s own email program or WhatsApp opens with the answers filled in |
| Nothing | The form says that nothing was sent |

A hidden field and a wait of two seconds stop simple robots.

## The hosting

The website goes online with a button on GitHub: **Actions**, **Upload website**, **Run workflow**. Nothing is uploaded by itself, also not after a change on `main`. Files travel over SFTP, which is encrypted.

### Set it up once

1. In the control panel of the hosting, turn on SSH and SFTP and set a password.
2. On GitHub, open **Settings**, **Secrets and variables**, **Actions**, and add three secrets: `HOSTING_HOST` (the SSH hostname), `HOSTING_USER` and `HOSTING_PASSWORD`. Never write these in a file, because this repository is public.
3. Press the button with **Only check**. It stops and shows the fingerprint of the server, before it sends the password. Put it in `hosting.json`. From then on, the upload stops when another server answers.
4. Press it again. It names the usual folders for a website, with how much is in them. Put the folder of the website in `hosting.json`. The control panel shows it next to the domain.
5. Press it once more. It now says how many files it would send and whether old files are in the way.

### Each upload

Press the button with **Upload the website**. It says what `npm run check:launch` still misses, but does not stop for it, so that the website can be tried on the hosting before the launch. Search engines stay away while `launched` is false in `src/site.config.ts`.

- It sends only files that changed, and pages last.
- It keeps a list of its own files on the hosting, in `.sendcargo-files.json`. It replaces and deletes only files on that list.
- Other files that are in the way stop the upload. Tick the box to move them to a folder `sendcargo-old-files-…` beside the website first. Nothing of somebody else is deleted.
- When an upload breaks off, press the button again. It finishes the work.
- The logs are public. `scripts/hosting.mjs` must not print names of files on the hosting that are not part of the website.

## Before the launch

- [ ] `npm run check:launch` finds nothing
- [ ] The button **Upload website** with **Only check** finds the hosting and the right folder
- [ ] Each form was sent once and arrived
- [ ] A native speaker who works in freight read the Arabic
- [ ] Somebody who works in customs read the pages about papers and delivery terms
- [ ] A lawyer read the privacy notice, for Europe and Saudi Arabia
- [ ] The figures about Saudi Arabia are still true
- [ ] The host shows `404.html` for an address that does not exist

## Choices

| Choice | Why |
|---|---|
| Astro and plain files | The website is mostly text. It loads fast, costs little to host, and stays apart from the platform and its data |
| English at `/`, Arabic at `/ar/` | Each page has its own address in each language, so search engines and shared links find the right one |
| Real photos, and 3D that looks real | The first drawn pictures looked like a cartoon, which doesn’t fit a company that carries expensive goods |
| One container in 3D through the whole website, since 29 December 2026 | It shows in one picture what SendCargo does: a plan that becomes a real load at the door. Before that each page had another drawing or map, and nothing was remembered |
| Titles on photos, since 29 December 2026 | White pages with a small drawing looked empty. A large photo shows at once what a page is about. The measured `veil` keeps the words clear |
| No signal flags, since 29 December 2026 | The strip of flags at the bottom of each page had nothing to do with the rest and felt out of place |
| Eight sizes of text, since 29 December 2026 | There were about 25 loose sizes. The design system has one set for the platform and one for promotion |
| Readex Pro with IBM Plex Sans Arabic, since 29 December 2026 | One family for everything was tried for a day. The owner chose the pairing again |
| The route line instead of flags and roads, since 29 December 2026 | One quiet sign that says what SendCargo does: a way with stops |
| Small movements, another for each kind of part, since 30 December 2026 | The first ones, with rising titles and photos that opened like a curtain, were too strong and all the same |
| One shape for every page, since 29 December 2026 | Four kinds of openings and about 25 kinds of parts made the pages long and hard to read |
| Three.js for 3D, GSAP for the movement inside a 3D story | Both are free for this use. Small things, such as a button, move with styles |
| Sharp corners and yellow, since December 2026 | The round corners and the orange felt soft and usual. Steel and a safety color fit freight better, and yellow stays apart from the colors of the places |
| Uploading with a button, not after each change | The owner decides when visitors see a change |
| Forms on the website instead of signing up in the platform | The platform can’t send emails to new companies yet. When it can, the buttons can lead there |
