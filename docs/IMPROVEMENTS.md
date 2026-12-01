# Suggested improvements (roadmap)

✅ = done in this round · ⏭ = suggested next

## Look & feel
* ✅ Full dark mode with a header toggle; the choice is remembered.
* ✅ Dark-friendly globe (city-lights texture, blue atmosphere glow).
* ✅ 7 selectable globe backgrounds, all offline.
* ✅ Animated data-link arcs and pulsing rings on the globe.
* ✅ Fonts, colours and branding moved to one config file.
* ⏭ Day/night terminator on the globe (real sun position, live time).
* ⏭ Plant-level pins on the globe (not just countries), coloured by status.
* ⏭ A "kiosk / control-room" mode: full screen, auto-tour between plants.
* ⏭ Hand-made country maps with official borders (see note in CHANGES.md).

## Reliability & offline
* ✅ Every library, font, texture and map is served locally.
* ⏭ Service worker so the page also opens when the server is briefly unreachable.
* ⏭ Health endpoint (`/api/health`) for monitoring.

## Code quality
* ✅ Debug route and leftover files removed; error handler fixed.
* ⏭ Split `script.js` (≈170 KB) into modules: `globe.js`, `scene.js`,
  `dashboard.js`, `api.js`.
* ⏭ Split `server.js` into `backend/routes/*`.
* ⏭ Add ESLint + Prettier and a `npm test` with a few API smoke tests.
* ⏭ Move plant/country data (`countryConfig`, `plantConfig` in `script.js`)
  into the database, so admins can add sites without code changes.

## Security
* ✅ Startup warning when default ingest credentials are used.
* ⏭ Force a password change for the default `admin` account.
* ⏭ Rate-limit `/api/auth/login`.
* ⏭ Use `httpOnly` cookies instead of bearer tokens in `localStorage`.
* ⏭ HTTPS + single sign-on (Azure AD / Okta) for production.

## Digital twin features
* ⏭ Real connectors: MQTT and OPC UA bridges that post to `/api/ingest/reading`.
* ⏭ Historical playback ("time slider") of sensor values on the 3D model.
* ⏭ Predictive maintenance score per machine (trend + threshold forecast).
* ⏭ Work-order / alert hand-off (email, Teams) from the Alerts tab.
