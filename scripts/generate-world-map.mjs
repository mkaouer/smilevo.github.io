// Regenerates content/world-map.json (country outlines for the Publications Analytics map).
// One-off tool, not part of the build. Needs: npm i world-atlas topojson-client d3-geo (in a temp dir).
// Run from that dir: node generate-world-map.mjs <path-to-site>/content/world-map.json
import { readFileSync, writeFileSync } from 'node:fs';
import { feature } from 'topojson-client';
import { geoEqualEarth, geoPath, geoCentroid, geoArea } from 'd3-geo';
const load = (n) => {
  const t = JSON.parse(readFileSync(`node_modules/world-atlas/countries-${n}.json`));
  return feature(t, t.objects.countries).features.filter((x) => x.properties.name !== 'Antarctica');
};
const lo = load('110m'),
  hi = load('50m');
const W = 960,
  H = 500;
const proj = geoEqualEarth().fitExtent(
  [
    [4, 4],
    [W - 4, H - 4],
  ],
  { type: 'FeatureCollection', features: lo },
);
const path = geoPath(proj).digits(1);
const big = (f) => {
  if (f.geometry.type !== 'MultiPolygon') return f;
  let b = null,
    m = -1;
  for (const c of f.geometry.coordinates) {
    const g = { type: 'Polygon', coordinates: c };
    const a = geoArea(g);
    if (a > m) {
      m = a;
      b = g;
    }
  }
  return { type: 'Feature', geometry: b };
};
const cen = (f) => {
  const p = proj(geoCentroid(big(f)));
  return p ? { cx: +p[0].toFixed(1), cy: +p[1].toFixed(1) } : {};
};
const have = new Set(lo.map((x) => x.properties.name));
const extras = hi
  .filter((x) => !have.has(x.properties.name))
  .map((x) => {
    const p = proj(geoCentroid(x));
    return p && { name: x.properties.name, x: +p[0].toFixed(1), y: +p[1].toFixed(1) };
  })
  .filter(Boolean);
const out = {
  width: W,
  height: H,
  countries: lo.map((x) => ({ name: x.properties.name, d: path(x), ...cen(x) })).filter((x) => x.d),
  extras,
};
writeFileSync(process.argv[2], JSON.stringify(out));
console.log(out.countries.length, extras.length, JSON.stringify(out).length);
