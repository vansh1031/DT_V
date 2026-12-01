# What changed

Start the app: `cd backend && npm install && npm start` → open http://localhost:3007

## 1. Dark mode
* **What:** Full dark theme for every screen: header, globe, regional map, 3D factory, panels, charts.
* **See it:** Click the **sun/moon button** in the header (left of *Sign in*). Your choice is remembered.
* **Default:** Dark. To change it, set `theme.default` in `frontend/public/config/app-config.js`.

## 2. Dark-friendly globe
* **What:** In dark mode the globe shows the **night Earth with city lights** and a blue glow.
  Light mode keeps the blue-marble Earth.
* **See it:** Home page (globe). Toggle the theme to compare.

## 3. Globe backgrounds (7 options)
* **What:** Starfield, Deep space, Aurora, Blueprint grid, Circuit, Daylight, Plain.
* **See it:** Click **Background** (top-right of the globe) and pick one. Each theme remembers its own choice.

## 4. Data-link arcs and pulsing rings
* **What:** Animated arcs from India (HQ) to the other country hubs; pulsing rings on every hub.
* **See it:** Home page globe. Turn them off with `globe.showArcs` / `globe.showRings` in the config.

## 5. Works without internet
* **What:** Three.js, Draco decoder, globe.gl, Chart.js, fonts, globe textures and country maps are now local files.
  Before this change the globe, 3D models and charts all failed to load without internet.
* **See it:** Disconnect from the network and reload: everything still works.

## 6. One config file for look & feel
* **What:** `frontend/public/config/app-config.js` controls brand text, fonts, all colours (light and dark),
  default theme, globe textures/speed/arcs, background list, and 3D scene colours.
* **See it:** Change `brand.name`, save, then hard-refresh (Ctrl+Shift+R).
* **Reference:** `docs/CONFIGURATION.md`.

## 7. Offline country maps
* **What:** Regional view outlines for India, Germany and USA are now local SVGs (they were loaded from simplemaps.com and Wikimedia).
* **See it:** Click a country pin on the globe.

## 8. Clean-up and fixes
* Removed the public debug endpoint `/api/debug-meshes` and the leftover files `check.js`, `out.json` and `test.txt`.
* Error handler now catches every route. Unknown `/api/...` URLs return JSON 404.
* Startup warning when `/ingest` uses the default `admin/admin123` login.
* `backend/.env.example` + `npm run start:env` for settings.
* The bundled `showroom.db` (it contained the default admin password and demo data) is no longer in the repo. A fresh one is created on first start.
* Globe now resizes with the window and pauses rendering when hidden.

## 9. Documentation
* `docs/README.md` is the index: architecture, configuration, API, coding standards, improvement roadmap.

## Images added (all offline, in `frontend/public/assets/globe/`)
| File | What it is | Used for |
|---|---|---|
| `earth-night.jpg` | Night Earth with city lights (NASA) | Dark-mode globe |
| `earth-dark.jpg` | Plain dark-blue Earth, no lights | Optional dark globe (config) |
| `earth-blue-marble.jpg` | Daytime satellite Earth (NASA Blue Marble) | Light-mode globe (same as before, now local) |
| `earth-topology.png` | Greyscale height map | Globe relief/bump |
| `night-sky.png` | Starfield photo | "Starfield" background |

The other backgrounds are pure CSS (no images).
Country maps in `assets/maps/` are generated from Natural Earth data.

## ⚠ Please review
* **India map border:** Natural Earth shows *de facto* borders (e.g. Kashmir). If you need India's official
  border, replace `assets/maps/india.svg` with an approved outline. The globe texture is unaffected.
* **Logo in dark mode:** shown in white for contrast. Remove the last rule in `globe.css` to keep the colour logo.
