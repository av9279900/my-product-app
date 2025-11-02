## Copilot instructions for this repository

Purpose: short, actionable guidance so an AI coding assistant can be immediately productive editing this Create React App front-end.

- Quick start (how to run/build/test)

  - Install: `npm install` (uses `package.json` at repo root)
  - Dev server: `npm start` — runs the Create React App dev server on http://localhost:3000
  - Tests: `npm test` — runs the react-scripts/Jest test runner (see `src/setupTests.js`)
  - Production build: `npm run build` → outputs `build/`

- Big picture

  - This is a single-page React app bootstrapped with Create React App. See `package.json` scripts and dependencies.
  - UI library: Chakra UI (look for `@chakra-ui/react` in `package.json`). Components are built with Chakra primitives.
  - Main UI surface: `src/App.js` — it currently contains the primary layout, the `productData` array that drives the cards/accordion UI, and an inline `FeatureCard` component.
  - Static assets live in `public/` and global CSS in `src/*.css` (e.g., `index.css`, `App.css`).

- Project-specific conventions & patterns to follow

  - Small app: features are modeled as objects in `productData` inside `src/App.js` with shape { key, title, icon, description, sections: [{key,title,details}] }. When adding a new product feature, add an object to this array or extract it into `src/components/FeatureCard.js`.
  - ChakraProvider is used at the top-level inside `App.js` — theme or provider-level changes should be done there (or moved to `src/index.js` if centralized provider is preferred).
  - Prefer Chakra primitives and props for styling instead of raw CSS when adding new components (e.g., Box, Flex, HStack, Heading).
  - Icons are provided by `react-icons` (see imports in `src/App.js`). Follow the same pattern when adding icons.

- Integration & external dependencies

  - Currently there are no network/API integrations in the codebase — all data is local (see `productData` in `src/App.js`). If you add back-end calls, use `fetch` or a small client (axios) and put API URLs into `.env` as `REACT_APP_*` keys.
  - React version and build: `react` ^19 with `react-scripts` 5.0.1 (see `package.json`). Confirm compatibility when upgrading major dependencies.

- Tests & debugging notes

  - Tests use react-scripts' Jest config plus Testing Library (see `src/setupTests.js`). Use `npm test` and the interactive watch for local unit tests.
  - For quick UI checks run `npm start` and open http://localhost:3000; use browser devtools and React DevTools for inspection.

- Concrete examples (copy/paste friendly)

  - Add a new feature (quick): open `src/App.js`, append an object to `productData` with keys `key`, `title`, `icon`, `description`, and `sections` array. The UI auto-renders new entries.
  - Extract component: create `src/components/FeatureCard.js` exporting the `FeatureCard` component from `src/App.js`, update imports in `src/App.js`, and keep Chakra usage consistent.

- What NOT to change without verification

  - Do not `eject` (the project uses `react-scripts` and the README warns eject is one-way). Only eject if you intentionally want to own build config.

- Useful files to inspect when working here
  - `package.json` — scripts, React/Chakra versions
  - `src/App.js` — main UI and data (productData) driving the app
  - `public/index.html` and `public/manifest.json` — static asset and PWA metadata
  - `src/setupTests.js` — test setup for Jest/Testing Library

If anything above is unclear or you'd like the instructions to cover code-style linting, CI commands, or adding API integration templates, tell me which area to expand and I will iterate.
