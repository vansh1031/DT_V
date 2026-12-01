# digital-twin-showroom

## Structure
```
backend/            Express API + SQLite (server.js, db.js, auth.js)
  uploads/custom/    User-uploaded .glb files
  data/              SQLite database file
frontend/
  public/            Static site served by the backend (index.html, script.js, style.css, assets/)
  components/        New UI reference pieces (header-footer.html, logo) — not yet wired into public/
docs/
  README.md          Original project README (setup, API docs, ingest key info)
```

## Run
```
cd backend
npm install
npm start
```
Backend serves the frontend from `frontend/public` automatically — same as before, just reorganized.

## Adding pages later
Put new static pages/components under `frontend/public/` (or `frontend/components/` while still in design review), and new API routes as separate files under `backend/routes/` (create this folder when you add the first one) instead of growing `server.js` further.
