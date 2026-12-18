# CampusEats

[Live site](https://campuseats-2410376.web.app) | [Wani Cafe](https://campuseats-2410376.web.app/vendor/2410376-wani-cafe) | [My orders](https://campuseats-2410376.web.app/orders)

CampusEats lets students browse campus vendors, filter dishes by dietary tags and order for pickup. A dish must match every selected tag.

## Development

Run `npm ci` and configure the Firebase web app variables used in `src/firebase.js` in a local `.env.local` file. Start Vite with `npm run dev`.

- `npm test` watches for changes. Use `npm run test:run` for a single run.
- `npm run build` creates the production site in `dist`.
- `npm run deploy` rebuilds and publishes both Hosting and Firestore rules to `campuseats-2410376`. Sign in with `npx firebase login` first.

## Vendor data credits
- Wani Cafe: 2410376
- Ivory Cafe: 2413672
- Minha Cafe: 2415896
