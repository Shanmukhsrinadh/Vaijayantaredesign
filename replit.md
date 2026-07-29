# Vaijayanta Real Estate Agency

A React + Vite web application for Vaijayanta, a real estate agency selling VMRDA & RERA approved plots across Andhra Pradesh.

## Stack
- **React 19** + **TypeScript**
- **Vite 8** (dev server on port 5000)
- **Tailwind CSS v4**
- **Framer Motion** — animations
- **Leaflet / MapLibre GL** — interactive maps
- **Wouter** — client-side routing
- **EmailJS** — contact form email delivery
- **Spline** — 3D viewer integration

## How to run
```
npm run dev
```
Starts the Vite dev server at `http://localhost:5000`.

## Build & deploy
```
npm run build   # builds to /dist
npm run deploy  # deploys to GitHub Pages (gh-pages branch)
```
> Note: The Vite `base` path is set to `/Vaijayantanew/` only during `build` (for GitHub Pages). In dev mode it uses `/`.

## Key pages
- `/` — Home (hero, services, work, locations, contact sections)
- `/cities/:id` — City/location detail page
- `/privacy`, `/terms`, `/cookies` — Legal pages
- `/credits` — Credits

## Environment / secrets
- **EmailJS** — the contact form requires EmailJS credentials (service ID, template ID, public key). These are referenced in `src/sections/Contact.tsx` or similar. Add them as environment variables or directly in the EmailJS init call if needed.

## Notes
- `lodash` override set to `^4.17.21` in `package.json` to avoid a blocked vulnerable `lodash@3.x` transitive dependency from `gh-pages`.

## User preferences
