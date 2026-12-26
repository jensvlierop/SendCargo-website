# Guide to the website

## The pages

| Page | What it is for |
|---|---|
| Home | Sends a visitor to the right place: ask for a price, or join as a carrier |
| Ship with us | Explains the service to customers and holds the quote form |
| Join the network | Explains the work to carriers, warehouses, agents and customs brokers, and holds the form to join |
| The platform | Shows real screens |
| Saudi Arabia | The trade between Europe and Saudi Arabia, the goals of Vision 2030, and what SendCargo adds |
| About, Contact, Privacy notice | Who we are, one form for all other questions, and what happens with personal details |

## Texts

- English and Arabic stand next to each other in `src/content`. Change both. The type check fails when a part is missing in one language.
- Write the Arabic from the meaning, not word by word. Digits are 0 to 9 in both languages.
- Write plain, short sentences. Use the words of the platform: carrier, customs broker, booking, quote.
- Say only what is true and confirmed today. Numbers of customers, carriers, offices or shipments, payment terms and licences need a confirmation from the owner first.
- The platform works out where a shipment probably is. Don’t call that live tracking.
- Each figure about Saudi Arabia has a source in `src/content/saudi.ts`. Change the figure and the source together. SendCargo is independent of Vision 2030: keep the line that says so, and don’t use its logo.

## Look

- The design system decides colours, type and controls. `design-system.css` and `fonts` are copies: replace them as a whole.
- Orange marks one thing: where the goods are now, or the page you are on.
- The thin vertical ribs are the wall of a container. They belong on blocks that stand for cargo or a container.
- Use start and end in the styles, never left and right. Only the map keeps its direction.
- Look at each change at 1440 and 390 pixels, in both languages.

## The route map

`src/content/map.json` holds the places and the example routes, as points on `public/land.svg`. Both come from the map of the platform (Natural Earth, public domain). To add a route, take the points from `wayOf` in `src/core/geo.ts` of the platform, subtract 1400 from x and 560 from y, and add the names of the places to `src/content/common.ts`.

## Pictures of the platform

They are in `src/assets/screens`, one for each language, and show the demo of the platform with sample data. To renew them: start the platform with `npm run try`, take the page at 1180 pixels wide (390 for a phone) and double sharpness, and save it as WebP under the same name. Never use a picture with details of a real customer.

`node scripts/share.mjs` draws the pictures that show when somebody shares a link.

## Forms

`src/site.config.ts` decides where the answers go.

| Filled in | What happens |
|---|---|
| `formUrl` | The answers go there as JSON. This is the best way: the visitor stays on the page. The receiver must allow requests from the website and should limit how many it accepts |
| Only `email` or `whatsapp` | The visitor’s own email program or WhatsApp opens with the answers filled in |
| Nothing | The form says that nothing was sent |

A hidden field and a wait of two seconds stop simple robots.

## Before the launch

- [ ] `npm run check:launch` finds nothing
- [ ] Each form was sent once and arrived
- [ ] A native speaker who works in freight read the Arabic
- [ ] A lawyer read the privacy notice, for Europe and Saudi Arabia
- [ ] The figures about Saudi Arabia are still true
- [ ] The host shows `404.html` for an address that does not exist

## Choices

| Choice | Why |
|---|---|
| Astro and plain files | The website is mostly text. It loads fast, costs little to host, and stays apart from the platform and its data |
| English at `/`, Arabic at `/ar/` | Each page has its own address in each language, so search engines and shared links find the right one |
| Forms on the website instead of signing up in the platform | The platform can’t send emails to new companies yet. When it can, the buttons can lead there |
