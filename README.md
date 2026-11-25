# Andrew Lichmanov — EPK

Electronic press kit, built with React + TypeScript + Vite and hosted on GitHub Pages at
https://alichman.github.io/epk/.

## Scripts

| Command           | What it does                                          |
| ----------------- | ----------------------------------------------------- |
| `npm start`       | Dev server at http://localhost:3000/epk/              |
| `npm run build`   | Type-check and build to `dist/`                       |
| `npm run preview` | Serve the production build locally                    |
| `npm run lint`    | ESLint                                                |
| `npm test`        | Vitest (watch mode; `npx vitest run` for a single run) |
| `npm run deploy`  | Build and push `dist/` to the `gh-pages` branch       |

Gallery photos are picked up automatically from `src/assets/gallery/`.
