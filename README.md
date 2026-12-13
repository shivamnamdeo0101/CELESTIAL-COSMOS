# Celestial Cosmos

An interactive Hindi/English Vedic astrology observatory. Explore the chart, inspect planetary and house relationships, and follow the timeline with responsive playback controls.

**Live site:** [celestial-cosmos.web.app](https://celestial-cosmos.web.app/)

## Features

- Interactive 3D and SVG chart powered by Three.js and Astronomy Engine.
- Click a planet or house to pin its details, dashed relationship lines, and line-color explanations.
- Click another chart target to switch the pinned details; click outside the chart to dismiss them.
- Responsive layout and playback steps from one second through one year.

## Get started

Requires Node.js 18 or newer.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The development server is bound to `127.0.0.1`.

## Build and preview

```sh
npm run build
npm run preview
```

Vite writes the production site to `dist/`; preview is served at `http://127.0.0.1:4173/`.

## Deploy to Firebase Hosting

The Firebase project is configured as `celestial-cosmos`, and Hosting serves `dist/`. Install and authenticate the Firebase CLI, then run:

```sh
npm run build
firebase deploy --only hosting
```

## Project structure

- `src/App.jsx` — React application view and chart startup.
- `src/application.html` and `src/styles.css` — application markup and styles.
- `src/astrology-bootstrap.js` — loads the local astronomy libraries and starts the chart.
- `src/astrology-engine.js` — chart calculations, rendering, interactions, and playback.
- `public/404.html` — Firebase Hosting not-found page.

The UI is mounted by React; the chart renderer remains an isolated imperative module to preserve its existing SVG/Three.js behavior.
