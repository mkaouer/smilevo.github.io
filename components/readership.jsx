import Link from 'next/link';
import { readership, papers } from '@/lib/content';

const fmt = (n) => n.toLocaleString('en-US');
const month = (iso) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
const year = (iso) => iso.slice(0, 4);

export default function Readership() {
  const r = readership;
  return (
    <section className="readership" aria-labelledby="readership-title">
      <h2 id="readership-title">Readership</h2>
      <p className="count">
        Open-access downloads from the {r.source}, since {year(r.since)}. Snapshot of{' '}
        {month(r.asOf)}.
      </p>
      <dl className="stat-row">
        <div>
          <dt>Downloads</dt>
          <dd>{fmt(r.allTime.downloads)}</dd>
        </div>
        <div>
          <dt>Countries and regions</dt>
          <dd>{fmt(r.allTime.countries)}</dd>
        </div>
        <div>
          <dt>Page views</dt>
          <dd>{fmt(r.allTime.pageViews)}</dd>
        </div>
        <div>
          <dt>Downloads, last 30 days</dt>
          <dd>{fmt(r.last30Days.downloads)}</dd>
        </div>
        <div>
          <dt>Page views, last 30 days</dt>
          <dd>{fmt(r.last30Days.pageViews)}</dd>
        </div>
        <div>
          <dt>Countries and regions, last 30 days</dt>
          <dd>{fmt(r.last30Days.countries)}</dd>
        </div>
      </dl>
      <div className="readership-lists">
        <div>
          <h3>Most downloaded</h3>
          <ol>
            {r.topPapers.map((t) => {
              const p = papers.find((x) => x.id === t.id);
              return (
                <li key={t.id}>
                  <Link href={`/publications/${t.id}/`}>{p?.title || t.id}</Link>
                  <span className="count"> {fmt(t.downloads)}</span>
                </li>
              );
            })}
          </ol>
        </div>
        <div>
          <h3>Top countries</h3>
          <ol>
            {r.topCountries.map((c) => (
              <li key={c.name}>
                {c.name}
                <span className="count"> {fmt(c.downloads)}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
