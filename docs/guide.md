# Guide to the website

## The pages

Each page is for one kind of visitor and ends in one way to reach SendCargo.

| Page | For | Form |
|---|---|---|
| Home | Everybody. The visitor chooses a side, looks inside a container, follows it and tries a route | A short price form that goes on in the quote form |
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

The pages for customers, services, members and partners are built from blocks:

- The texts are in `src/content/topics`. A page is a list of blocks, and `types.ts` says which blocks exist: points, steps, a picture with text, papers to tick, who sees what, a table, questions, and the parts to play with.
- `src/content/topics/index.ts` gives each page its picture, its form and where to read on.
- To add a page: add its name to the right list in `src/lib/lang.ts`, write the text in both languages and add a line in `index.ts`. The menu, the bottom of the page and the tests follow by themselves.

## The parts to play with

| Part | Where | What it needs |
|---|---|---|
| Look inside one shipment | Home | The 3D container in `src/lib/box3d.ts`. It starts as a drawing in lines, turns into steel, opens and fills while the page scrolls. Without 3D, or for somebody who asked for less motion, it is a picture with four texts |
| Follow one container | Home | `src/lib/journey.ts` says where the truck, the crane and the ship are at each moment. Without a script, or for somebody who asked for less motion, it is a picture with six texts |
| Route explorer | Home, Carriers | `src/content/map.json`. For carriers, each part has a button that fills in the form |
| Load planner | Ship, sea, road, shared containers, exporters | `src/lib/load.ts` holds the sizes and the most pallets for each container. It is a first guide, and says so. The load is shown in 3D and can be turned by hand. Without 3D it is a drawing |
| Delivery terms | European exporters | Incoterms 2020, in `src/content/interactive.ts` |
| Boxes packed loosely or tightly | Air freight | `src/lib/scenes/air.ts`, with the sizes in `PACKS` and the rule of 167 kilos in `src/lib/load.ts`. It packs itself once, then the visitor chooses |
| A pallet in the warehouse | Storage | `src/lib/scenes/storage.ts`. It follows the five steps beside it |
| A steel building that goes back to the factory | Projects | `src/lib/scenes/building.ts`. It follows the five steps of the plan, from the last day to the first |
| The plan for one company | The platform | `PlanFor.astro`. Choose a company: its own work stays solid and the rest becomes an outline. It works without a script |
| Containers and trucks at one scale | Sea, road | `Scale.astro`, drawn in metres in `src/lib/draw/side.ts`. A row with figures shows its load when you read it or point at it |
| What your boxes count as | Air freight | `Weigh.astro`, with the texts in `src/content/weigh.ts` and the rule of 167 kilos in `src/lib/load.ts` |
| Six places in a container | Shared containers | `Share.astro`. The places come from `src/lib/load.ts`, so they are the same as in the load planner |
| Three papers, one mistake | Customs | `Compare.astro`. The papers are an example, and say so |
| Free and agreed days | Storage | `Days.astro`. An example, not a promise of a number of free days |
| A plan that is read back | Projects | `Back.astro`. The order is fixed, the lengths are an example. Don’t write weeks beside it without a confirmation |
| Papers to tick | Importers, exporters, customs, brokers | A list in the text of the page. Nothing is kept or sent |

## Texts

- English and Arabic stand next to each other in `src/content`. Change both. The type check fails when a part is missing in one language.
- Write the Arabic from the meaning, not word by word. Digits are 0 to 9 in both languages.
- Write plain, short sentences. Use the words of the platform: carrier, customs broker, booking, quote.
- Say only what is true and confirmed today. Numbers of customers, carriers, offices or shipments, payment terms and licences need a confirmation from the owner first.
- The platform works out where a shipment probably is. Don’t call that live tracking.
- Each figure about Saudi Arabia has a source in `src/content/saudi.ts`. Change the figure and the source together. The two lanes on that page are as thick as `FLOWS` in the same file. SendCargo is independent of Vision 2030: keep the line that says so, and don’t use its logo.

## Look

One rule holds for everything: **what is still a plan is an outline, and what works is solid.** An empty field is a line and a filled one a block. The way ahead is dotted, the way that is done is a yellow line. The arrow of a button is an outline until you point at it. This look is for promotion: the website, presentations and posts. The platform keeps its own, calmer look.

- `design-system.css` and `fonts` are copies: replace them as a whole. The design system has a part Promotion with the same elements and rules as this website. Change a rule in both. Put changes for the website in `controls.css` (what somebody can press or fill in), `site.css` (blocks and pages) and `plan.css` (blueprints, map, codes and flags). Three files hold what only some pages use: `services.css` (the services), `members.css` (customers, members and partners) and `company.css` (the platform, shipping, industries, Saudi Arabia and the company).
- White, near-black green (`--paper`) and thin lines. No pale washes, no haze over a photo, no gradients behind a text. A title never lies on a photo: it stands on white or on dark, and the photo is sharp beside it or below it.
- Every corner is sharp and whole. No cut corners, no round ones. Only a radio button and a loading ring are round.
- Readex Pro for all text, in English and Arabic. Large titles are thin (400), close together and not bold. Running text is 350, small titles 500.
- Blocks that belong together share one line of one pixel: `gap:1px`, with the color of the line as the background. No shadows.
- Yellow (`--accent`) is the load: the container, the way that is done, what you have chosen, and the one button that matters most. Use it for one or two things in a view. On white, yellow is a surface with dark words on it, never a word or a thin line. It is not the color of a place.
- Movement shows something: the journey, a route, a load, what a button does. A text that is not read yet is never hidden to make it appear. Everything stands still for somebody who asked their computer for less motion.
- Use start and end in the styles, never left and right. Only maps and the journey keep their direction. Some photos are mirrored in Arabic.
- Look at each change at 1440 and 390 pixels, in both languages: `node scripts/look.mjs`.

## Blueprints, maps, codes and flags

| Part | Use it for | How |
|---|---|---|
| Blueprint | The real thing that a page is about, with one yellow load. One in the opening of a page, on dark (`--net`, `--paper`) | `<Drawing name="ship" lang={lang} />`. The names: truck, ship, plane, container, hall, racks, gate, factory, frame, pallet, port. They are real sizes. The shapes are in `src/lib/draw/solids.ts`. What the goods of a sector travel in is in `goods.ts` beside it: machine, steel, tank, reefer, hold, and empty for an address that does not exist. On a topic page, `drawing` takes the place of `img` in steps and split. After a change, run `node scripts/draw.mjs`, which leaves out every line that you could not see |
| Network plan | A route. Coast lines without borders, square stops, dotted for what can come, yellow for what is done | `Explorer.astro`, and the opening of the home page (`Hero.astro`, `src/lib/scenes/network.ts`), which puts the blueprints on the map |
| A piece of the network plan | Any page: the way back, suppliers that meet, trade in two directions | `NetPlan.astro`, or the block `{ is: "net" }` on a topic page. `ways` go from place to place, dotted, or yellow with `done`. `wide` makes a line thicker |
| Code of a place | A small mark beside the name, never without it: RTM Rotterdam | `codes` in `src/content/common.ts`: the last three letters of the official UN/LOCODE. A new place gets its code from that list |
| Signal flag | One of the six steps of a shipment | `<Flag of="Q" />`, with its meaning in words beside it, from `src/content/flags.ts`. The third value of a step on a topic page adds it |
| Part in the plan | What one kind of company does in the six steps: a solid block where it acts, a dotted outline where it doesn’t | A block `{ is: "part", who: "carrier", … }` in the text of a page (`Part.astro`). The words come from `src/content/plan.ts`, so change them there |

**The flags have a fixed meaning.** They are the flags of the International Code of Signals, in our colors. A flag that stands alone always means its own message and its own step:

| Flag | Step | It says |
|---|---|---|
| K | Booking, and every form | I wish to communicate with you |
| P | Preparation | Everybody on board, we are about to leave |
| H | Main transport | I have a pilot on board |
| Q | Customs | I ask permission to enter |
| M | Delivery | My ship has stopped |
| C | Completion, and a form that is sent | Yes |

Always square, always with the step or the message in words beside it, small, and never as decoration. No other flag stands alone. Nine flags together in a square (`Sign.astro`) spell SENDCARGO: a signature, once, at the end of a page.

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

## Movement

`src/lib/motion.ts` moves things while the page scrolls. A page asks for it with an attribute:

| Attribute | What moves |
|---|---|
| `data-slow` | A picture moves slower than its frame. `first` is for the picture at the top of a page |
| `data-words` | A sentence lights up word by word. It can be read before that too |
| `data-line` | The line beside a list of steps fills |
| `data-bars` | The bars of a figure grow once |

In the opening of a page the blueprint is laid down from one side while a thin line passes over it. That is a style, without a script, and happens once.

After a change of the map on the home page, run `node scripts/hero.mjs` to renew the pictures that stand in for it.

The 3D container (`src/lib/box3d.ts`) and the movement load after the page itself, and the 3D only when somebody comes near it. A computer without a graphics card gets the picture, because 3D would make the page slow. Add `#3d` to the address to see it there too. After a change of the container or of `src/lib/kit3d.ts`, run `node scripts/box.mjs` to renew the picture that replaces it. It uses `#box`, which leaves out the floor.

### 3D stories

Rules for 3D on a page:

- At most one 3D part on a page, and only when it explains something that a photo can’t. The pages with the load planner have their part already. Only the home page has two: the map at the top and the container.
- It looks real: real sizes, worn paint, wood, steel and shadows. Thin lines are the plan, and steel and wood are the real thing. No loose decoration.
- The photo stays in the page. It shows until the 3D runs, and for somebody without 3D or with less motion. So the text must make sense without the 3D.

`src/lib/kit3d.ts` holds what all 3D shares: light, floor, paint, wood and pallets. A story is one file in `src/lib/scenes`, which says how everything stands at a moment `t`: 0 is the first step, 1 the second. `show.ts` plays it, and `Scene.astro` puts it in the page. To add one, write the scene, add its name in `Scene.astro` and in `types.ts`, and give a block with steps `scene: "name"`.

## Photos

The photos in `src/assets/photos` come from [Unsplash](https://unsplash.com/license), whose licence allows use on a business website without asking. `src/lib/images.ts` holds the name of each maker. The page About shows them, and the bottom of each page says that the photos show the work in general and not our own ships, trucks or buildings.

To add or replace one:

1. Choose a real photo with one clear subject, in calm colours. No drawings, no pictures made by a computer, and nothing from Unsplash+, which has another licence.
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

`src/content/map.json` holds the places and the example routes. `src/assets/relief.webp` is the land below it, made by `art/relief.py` from Natural Earth (public domain). To add a route, take the points from `wayOf` in `src/core/geo.ts` of the platform, subtract 1400 from x and 560 from y, and add the names of the places to `src/content/common.ts`.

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
| Three.js for the container, GSAP for movement while scrolling | A container that opens and fills as you scroll can’t be done well with styles only. Both are free for this use. Small things, such as a button, move with styles |
| Sharp corners, one cut corner and yellow, since December 2026 | The round corners and the orange felt soft and usual. Steel, seams and a safety colour fit freight better, and yellow stays apart from the colours of the places |
| Forms on the website instead of signing up in the platform | The platform can’t send emails to new companies yet. When it can, the buttons can lead there |
