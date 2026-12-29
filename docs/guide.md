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

The website had become a mix of openings, colors and effects, so that a visitor had to find out each page again. Since 29 December 2026 every page has the same shape. Keep it, also when a new idea is nice:

1. **One opening**, dark: a title, one sentence, one button, and one picture beside it (`Intro.astro`).
2. **Two to four white parts**, chosen from the list below. A part is a title, at most one paragraph and one thing to look at.
3. **One tool or 3D part at most**: the load planner, the delivery terms, the papers, the route map or a 3D story.
4. **The last step**, dark: the form of the page, or a button to it (`Ask.astro`, `End.astro`).

| Part | Use it for |
|---|---|
| `Points.astro` | Three to six things to say, next to each other |
| `Steps.astro` | Something that happens in order, beside a photo or a 3D story |
| `split` in `Blocks.astro`, and `.duo` on a page | One text beside one picture. The picture always stands at the start |
| `Cards.astro` | Links to other pages, with a photo |
| `faq` in `Blocks.astro` | Questions. A small fact that needs no part of its own goes here |

The six sectors on Industries are the exception: six times the same part, with links to each at the top. A test checks the shape of every page.

The pages for customers, services, members and partners are built from these parts:

- The texts are in `src/content/topics`. A page is a list of blocks, and `types.ts` says which blocks exist.
- `src/content/topics/index.ts` gives each page its picture and its form.
- To add a page: add its name to the right list in `src/lib/lang.ts`, write the text in both languages and add a line in `index.ts`. The menu, the bottom of the page and the tests follow by themselves.

## The parts to play with

| Part | Where | What it needs |
|---|---|---|
| Follow one container | Home | `Journey.astro`. The visitor chooses one of six steps and the scene goes there. `src/lib/journey.ts` says where the truck, the crane and the ship are at each moment, and `STOPS` where the scene stands still. It never holds the page while somebody scrolls. Without a script it is a picture with six texts |
| Route map | Carriers | `Explorer.astro` with `src/content/map.json`. Each part has a button that fills in the form |
| Load planner | Ship, sea, road, shared containers | `src/lib/load.ts` holds the sizes and the most pallets for each container. It is a first guide, and says so. The load is shown in 3D (`src/lib/box3d.ts`) and can be turned by hand. Without 3D it is a drawing |
| Delivery terms | European exporters | Incoterms 2020, in `src/content/interactive.ts` |
| Papers to tick | Importers, Saudi exporters, customs | A list in the text of the page. Nothing is kept or sent |
| Boxes packed loosely or tightly | Air freight | `src/lib/scenes/air.ts`, with the sizes in `PACKS` and the rule of 167 kilos in `src/lib/load.ts`. It packs itself once, then the visitor chooses |
| A pallet in the warehouse | Storage | `src/lib/scenes/storage.ts`. It follows the five steps beside it |
| A steel building that goes back to the factory | Projects | `src/lib/scenes/building.ts`. It follows the five steps of the plan, from the last day to the first |
| Pictures of the platform | The platform | `Tour.astro`, one for each kind of user |
| The plan for one company | The platform | `PlanFor.astro`. Choose a company: its own work stays solid and the rest becomes an outline. It works without a script. The words are in `src/content/plan.ts` |

## Texts

- English and Arabic stand next to each other in `src/content`. Change both. The type check fails when a part is missing in one language.
- Write the Arabic from the meaning, not word by word. Digits are 0 to 9 in both languages.
- Write plain, short sentences. Use the words of the platform: carrier, customs broker, booking, quote.
- Say only what is true and confirmed today. Numbers of customers, carriers, offices or shipments, payment terms and licences need a confirmation from the owner first.
- The platform works out where a shipment probably is. Don’t call that live tracking.
- Each figure about Saudi Arabia has a source in `src/content/saudi.ts`. Change the figure and the source together. The two lanes on that page are as thick as `FLOWS` in the same file. SendCargo is independent of Vision 2030: keep the line that says so, and don’t use its logo.

## Look

This look is for promotion: the website, presentations and posts. The platform keeps its own, calmer look.

- `design-system.css` and `fonts` are copies: replace them as a whole. The design system has a part Promotion with the same elements and rules as this website. Change a rule in both. Put changes for the website in `controls.css` (what somebody can press or fill in), `site.css` (the parts of a page) and `plan.css` (blueprints, maps, codes, flags and the plan). Do not add a style for one page: use a part that exists.
- White, with near-black green (`--paper`) and its fine grid only for the opening, a tool, the last step and the bottom of the page. No other colored grounds, no haze over a photo, no gradients behind a text. A title never lies on a photo.
- Every corner is sharp and whole. Only a radio button and a loading ring are round.
- Readex Pro for all text, in English and Arabic. Titles are thin (400), running text is 350, small titles 500. The sizes are in the first lines of `site.css`. No outlined words, no text that stands on its side.
- Thin lines of one pixel (`--rule`, `--edge`) separate things that belong together. No shadows and no loose cards.
- Yellow (`--accent`) is for the one button that matters most, what you have chosen, and the load or the route in a picture. On white, yellow is a surface with dark words on it, never a word or a thin line. It is not the color of a place.
- Movement answers something that the visitor does, or shows a route or a load. The page always scrolls as usual. Everything stands still for somebody who asked their computer for less motion.
- Use start and end in the styles, never left and right. Only maps and the journey keep their direction. Some photos are mirrored in Arabic.
- Look at each change at 1440 and 390 pixels, in both languages: `node scripts/look.mjs`.

## Blueprints, maps, codes and flags

| Part | Use it for | How |
|---|---|---|
| Blueprint | The real thing that a page is about, with one yellow load. One in the opening of a page, on dark. The overview Ship with us shows a small one for each service | `<Drawing name="ship" lang={lang} />`. The names: truck, ship, plane, container, hall, racks, gate, factory, frame, pallet, port, and machine, steel, tank, reefer, hold and empty. They are real sizes. The shapes are in `src/lib/draw`. After a change, run `node scripts/draw.mjs`, which leaves out every line that you could not see |
| Network plan | In the place of a blueprint, on a page about the network: the home page (in 3D, `Hero.astro` and `src/lib/scenes/network.ts`), Saudi Arabia, Partners. Coast lines without borders, square stops, dotted for what can come, yellow for what is done | `NetPlan.astro`. `ways` go from place to place, dotted, or yellow with `done` |
| Code of a place | A small mark on a map, beside the name and never without it: RTM Rotterdam | `codes` in `src/content/common.ts`: the last three letters of the official UN/LOCODE |
| Signal flags | A small strip of nine square flags, only as a style element. It stands in the bottom of every page and nowhere else | `Sign.astro`, with the shapes in `src/lib/flags.ts`. Don’t explain the flags, don’t use one as an icon, and hide them from screen readers |

## Controls

Use the controls that exist, so that the same thing looks and works the same on every page. All of them work with the keyboard, and are at least 44 pixels high.

| Control | Use it for | How it works |
|---|---|---|
| `Button.astro` | An action or the next page | The part with the words is solid, the part with the arrow is an outline that becomes solid when you point at it. It turns into a wheel while something is sent. One yellow button for each view, the others are green, white or a line |
| A field, in `Form.astro` | Something to write | The question stands large in the empty field and moves up when you start. It gets a tick when the answer is good, and says below it what is wrong. An icon goes with each question, in `ICONS` in `src/content/form.ts` |
| `Way.astro` | From and to | Two fields that belong together, with a button that swaps them and a list of places. Other places can be written too |
| `Choice.astro` | One of a few, or several | One of a few is a bar with a part that slides. Several are cells to tick, which turn solid |
| Slider and switch, in `Load.astro` | A number that needs no precision, on or off | The slider has a minus and a plus, because sliding is hard on a phone |
| Steps of a form | Two or three steps | A road on which a truck drives along |

## Movement and 3D

In the opening of a page the blueprint is laid down from one side. That is a style, without a script, and happens once. Nothing else moves by itself when a page scrolls.

After a change of the map on the home page, run `node scripts/hero.mjs` to renew the pictures that stand in for it.

All 3D loads after the page itself, and only when somebody comes near it. A computer without a graphics card gets the picture, because 3D would make the page slow. Add `#3d` to the address to see it there too.

### 3D stories

Rules for 3D on a page:

- At most one 3D part on a page, and only when it explains something that a photo can’t. The load planner counts as one.
- It looks real: real sizes, worn paint, wood, steel and shadows. Thin lines are the plan, and steel and wood are the real thing. No loose decoration.
- The photo stays in the page. It shows until the 3D runs, and for somebody without 3D or with less motion. So the text must make sense without the 3D.

`src/lib/kit3d.ts` holds what all 3D shares: light, floor, paint, wood and pallets. A story is one file in `src/lib/scenes`, which says how everything stands at a moment `t`: 0 is the first step, 1 the second. `show.ts` plays it, and `Scene.astro` puts it in the page. To add one, write the scene, add its name in `Scene.astro` and in `types.ts`, and give a block with steps `scene: "name"`.

## Photos

The photos in `src/assets/photos` come from [Unsplash](https://unsplash.com/license), whose licence allows use on a business website without asking. `src/lib/images.ts` holds the name of each maker. The page About shows them, and the bottom of each page says that the photos show the work in general and not our own ships, trucks or buildings.

To add or replace one:

1. Choose a real photo with one clear subject, in calm colors. No drawings, no pictures made by a computer, and nothing from Unsplash+, which has another licence.
2. Leave out people who can be recognised, unless they gave SendCargo permission, and photos in which the name of another company is the first thing you see. Leave out religious places, the royal family and emblems.
3. Save it as WebP, 2000 pixels wide, in `src/assets/photos`, and add a line with the maker to `src/lib/images.ts`. `turns` allows it to be mirrored behind an Arabic title. Don’t use that for a place or for words.
4. When it stands next to a text instead of behind a title, describe in `alt` what it shows, in both languages.

Photos of our own work are better than any of these. Replace them as soon as there are some.

`rotterdam` and `jeddah` are photos from space, made by the European satellite Sentinel-2. They are free, but the line “Contains modified Copernicus Sentinel data” on the page About has to stay.

## The journey

The scene of the journey is a 3D model, seen from a drone. It is made with [Blender](https://www.blender.org) by the scripts in `art`. It shows no real place or company.

| Script | Makes |
|---|---|
| `real.py` | The materials: water, asphalt, concrete, fields, sand, glass, weathered paint |
| `kit.py` | The building blocks: container, truck, ship, crane, pallet, palm |
| `journey.py` | The long scene, the pieces that move over it (truck, container, ship, wake) and the cranes and roof that hang above them |
| `scenes.py` | Large pictures of a port, a ship, a yard, a factory and a plant. The website doesn’t use them now |
| `pictures.py` | Turns the results into the files in `src/assets/journey` |

To change something: make a Python environment with `pip install bpy pillow numpy`. Run `python art/journey.py 0.3 look 225` for a quick look at one place, and `python art/journey.py 1` for the real pictures, which takes about half an hour without a graphics card. The result is in `art/out`. Then run `python art/pictures.py`. If you move something in `journey.py`, move it in `src/lib/journey.ts` too.

## The route map

`src/content/map.json` holds the places and the example routes. The coast in `coast.json` comes from Natural Earth (public domain). To add a route, take the points from `wayOf` in `src/core/geo.ts` of the platform, subtract 1400 from x and 560 from y, and add the names of the places to `src/content/common.ts`.

## Pictures of the platform

They are in `src/assets/screens`, one for each language, and show the demo of the platform with sample data. To renew them: start the platform with `npm run try`, take the page at 1180 pixels wide (390 for a phone) and double sharpness, and save it as WebP under the same name. Never use a picture with details of a real customer.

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

## Before the launch

- [ ] `npm run check:launch` finds nothing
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
| Real photos, and one 3D scene that looks real | The first drawn pictures looked like a cartoon, which doesn’t fit a company that carries expensive goods. The journey stays a 3D model, because a photo can’t show one container from door to door |
| Three 3D stories besides the home page, since December 2026 | Air freight, storage and projects each explain something that moves: room, a place in a rack, an order of building. Customs, the platform and the pages for members are about papers and agreements, where 3D would only be decoration |
| One shape for every page, since 29 December 2026 | Four kinds of openings, about 25 kinds of parts and dark and light in turns made the pages long and hard to read. The home page went from 14,600 to 5,000 pixels at 1440 wide |
| Three.js for 3D, GSAP for the movement inside a 3D story | Both are free for this use. Small things, such as a button, move with styles |
| Sharp corners and yellow, since December 2026 | The round corners and the orange felt soft and usual. Steel and a safety color fit freight better, and yellow stays apart from the colors of the places |
| Forms on the website instead of signing up in the platform | The platform can’t send emails to new companies yet. When it can, the buttons can lead there |
