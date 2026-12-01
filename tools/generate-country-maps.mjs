// Generates the offline country outline SVGs used by the Regional view
// (frontend/public/assets/maps/*.svg) from Natural Earth data.
//
// One-off build helper — the generated SVGs are committed, so the app
// itself never needs this script or internet access.
//
// Usage (needs internet once, to install the three packages):
//   npm install --no-save world-atlas@2 topojson-client@3 d3-geo@3
//   node tools/generate-country-maps.mjs <output-dir>
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { feature } from 'topojson-client';
import { geoPath, geoMercator, geoAlbersUsa } from 'd3-geo';

const require = createRequire(import.meta.url);
const outDir = process.argv[2] || 'frontend/public/assets/maps';
const world = JSON.parse(readFileSync(require.resolve('world-atlas/countries-50m.json'), 'utf8'));
const countries = feature(world, world.objects.countries).features;

const SIZE = 800;
const FILL = '#7F93A8';

// ISO 3166-1 numeric id → output file + projection.
const TARGETS = [
  { id: '356', file: 'india.svg', projection: geoMercator() },
  { id: '276', file: 'germany.svg', projection: geoMercator() },
  { id: '840', file: 'usa.svg', projection: geoAlbersUsa() },
];

for (const { id, file, projection } of TARGETS) {
  const shape = countries.find((c) => c.id === id);
  if (!shape) throw new Error(`Country ${id} not found in world-atlas`);
  projection.fitExtent([[20, 20], [SIZE - 20, SIZE - 20]], shape);
  const d = geoPath(projection)(shape);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}">`
    + `<path d="${d}" fill="${FILL}" fill-opacity="0.28" stroke="${FILL}" stroke-width="1.5" stroke-linejoin="round"/></svg>\n`;
  writeFileSync(join(outDir, file), svg);
  console.log(`${file}: ${svg.length} bytes`);
}
