# GameHub

A shelf of mobile games you can browse by type, compare by App Store rating, download size and
requirements, and open in the official store.

[Live site](https://online-game-library.web.app/)

| Light | Dark |
| --- | --- |
| ![GameHub home page in the light theme](docs/home-light.png) | ![GameHub home page in the dark theme](docs/home-dark.png) |

## Features

- Search, filter and sort games, with shareable addresses for every search
- Save games to a shelf on your device, no account needed
- Accounts with email or Google: email confirmation, password reset, profile editing, deletion
- Light and dark themes, following the device setting
- Official cover artwork for every game, optimised and served locally

## Run it

Needs Node 22.12 or later.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Fill in `.env.local` with your web app settings from the Firebase console (Project settings, Your
apps). Builds stop with a clear message if they are missing.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run check` | Lint, tests and production build |
| `npm run data:refresh` | Updates ratings, sizes and requirements from the App Store |
| `npm run deploy` | Runs the checks, then deploys to Firebase Hosting |

To try accounts without touching real users, run
`npx firebase-tools emulators:start --only auth --project demo-gamehub` and set
`VITE_AUTH_EMULATOR_URL=http://127.0.0.1:9099` in `.env.local`.

## Add a game

1. Add an entry to `src/data/games.json`. The `id` is part of the address, so never reuse one.
2. Add its artwork to `public/covers`: `<id>-wide.webp` (960x540), `<id>-wide-small.webp` (480x270)
   and `<id>-square.webp` (480x480). Record where it came from in `docs/cover-sources.md`.
3. Run `npm run data:refresh`, then `npm run check`.

## How it fits together

- `src/pages` holds one file per page, `src/components` the shared pieces
- `src/index.css` holds the colours, type and shelf styles
- `scripts/postbuild.mjs` writes an HTML file per page, the sitemap and a real 404 page
- `firebase.json` sets caching and security headers. If the auth domain changes, or you call a new
  outside service, update its Content-Security-Policy too

Built with React, Vite, Tailwind CSS and Firebase Authentication.

## License

The code is under the [MIT License](LICENSE). Game names and the
artwork in `public/covers` belong to their publishers and are not covered by that license.
