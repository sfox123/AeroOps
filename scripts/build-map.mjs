// Generates src/content/map-dots.json: a dot-matrix of land for the
// "Where we focus" map (lon 40..112E, lat -8..36N). Run: npm run build:map
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { feature } from "topojson-client";
import { geoContains } from "d3-geo";

const require = createRequire(import.meta.url);
const topo = JSON.parse(readFileSync(require.resolve("world-atlas/land-50m.json"), "utf8"));
const land = feature(topo, topo.objects.land);

export const BOUNDS = { lonMin: 40, lonMax: 112, latMin: -8, latMax: 36 };
const STEP = 0.9; // degrees between dots
const dots = [];
for (let lat = BOUNDS.latMax; lat >= BOUNDS.latMin; lat -= STEP) {
  for (let lon = BOUNDS.lonMin; lon <= BOUNDS.lonMax; lon += STEP) {
    if (geoContains(land, [lon, lat])) dots.push([+lon.toFixed(2), +lat.toFixed(2)]);
  }
}
writeFileSync(
  new URL("../src/content/map-dots.json", import.meta.url),
  JSON.stringify({ bounds: BOUNDS, step: STEP, dots }),
);
console.log(`wrote ${dots.length} dots`);
