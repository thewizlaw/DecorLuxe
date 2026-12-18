# DecorLuxe Frontend

React single-page application for the DecorLuxe furniture and home-decor platform.

## Requirements

- Node.js (active LTS recommended)
- npm

## Setup

```bash
npm install
npm start
```

The development server runs at [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm start` — start the development server.
- `npm test` — run tests.
- `npm run build` — create an optimised production build.

## Structure

- `src/index.js` — React application bootstrap.
- `src/App.js` — client-side routes.
- `src/components/` — customer, seller, admin, product, payment, category, and designer UI.
- `public/` — static assets and HTML template.

## Backend connection

The frontend calls the Express API. Check the API base URL in the frontend source/configuration and update local or deployment configuration to match the backend host. Do not put private API keys, database credentials, JWT signing secrets, or payment secrets in frontend code.

For the overall system design and backend setup, see the repository-level [README](../README.md) and [architecture notes](../docs/ARCHITECTURE.md).
