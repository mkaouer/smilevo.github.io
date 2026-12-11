import worldMap from '@/content/world-map.json';
import { mapName } from '@/lib/analytics.mjs';

// Only the busiest countries get a count bubble; the rest are shaded.
const BUBBLE_MIN = 100;
const fmt = (n) => n.toLocaleString('en-US');
const shade = (v, max) => {
  const t = Math.sqrt(v / max);
  const buckets = ['#cfdcec', '#9fb8d6', '#6f95c0', '#3f6ea5', '#1d4a80', '#00274c'];
  return buckets[Math.min(buckets.length - 1, Math.floor(t * buckets.length))];
};

export default function WorldMap({ countries }) {
  const byName = new Map(countries.map((c) => [mapName(c.name), c.downloads]));
  const max = Math.max(...countries.map((c) => c.downloads));
  const known = new Set([
    ...worldMap.countries.map((c) => c.name),
    ...worldMap.extras.map((c) => c.name),
  ]);
  const missing = countries.filter((c) => !known.has(mapName(c.name)));
  const bubbles = [
    ...worldMap.countries.map((c) => ({ ...c, x: c.cx, y: c.cy })),
    ...worldMap.extras,
  ]
    .filter((c) => byName.has(c.name) && c.x != null && byName.get(c.name) >= BUBBLE_MIN)
    .map((c) => ({ name: c.name, x: c.x, y: c.y, n: byName.get(c.name) }));
  // Small places with no outline on the map (extras) get a small dot at their location.
  const dots = worldMap.extras
    .filter((c) => byName.has(c.name) && byName.get(c.name) < BUBBLE_MIN)
    .map((c) => ({ name: c.name, x: c.x, y: c.y, n: byName.get(c.name) }));
  const radius = (n) => 8 + 14 * Math.sqrt(n / max);
  return (
    <figure className="world-map">
      <svg
        viewBox={`0 0 ${worldMap.width} ${worldMap.height}`}
        role="img"
        aria-label={`World map of downloads by country or region, ${countries.length} places`}
      >
        <g>
          {worldMap.countries.map((c) => {
            const n = byName.get(c.name);
            return (
              <path key={c.name} d={c.d} fill={n ? shade(n, max) : '#e6ebf1'} className="country">
                <title>{n ? `${c.name}: ${fmt(n)} downloads` : c.name}</title>
              </path>
            );
          })}
        </g>
        <g>
          {dots.map((d) => (
            <circle key={d.name} cx={d.x} cy={d.y} r="3.5" className="dot">
              <title>{`${d.name}: ${fmt(d.n)} downloads`}</title>
            </circle>
          ))}
          {bubbles.map((b) => (
            <g key={b.name} className="bubble">
              <circle cx={b.x} cy={b.y} r={radius(b.n)} />
              <text x={b.x} y={b.y + 4} textAnchor="middle">
                {b.n >= 1000 ? `${(b.n / 1000).toFixed(1)}k` : b.n}
              </text>
              <title>{`${b.name}: ${fmt(b.n)} downloads`}</title>
            </g>
          ))}
        </g>
      </svg>
      {missing.length > 0 && (
        <figcaption className="count">
          Not drawn on the map: {missing.map((c) => `${c.name} (${fmt(c.downloads)})`).join(', ')}.
        </figcaption>
      )}
      <details className="map-table">
        <summary>All countries and regions ({countries.length})</summary>
        <ol>
          {[...countries]
            .sort((a, b) => b.downloads - a.downloads)
            .map((c) => (
              <li key={c.name}>
                {c.name}
                <span className="count"> {fmt(c.downloads)}</span>
              </li>
            ))}
        </ol>
      </details>
    </figure>
  );
}
