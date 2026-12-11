import { timeline, TYPE_ORDER, TYPE_LABEL } from '@/lib/analytics.mjs';
import TypeLegend from './type-legend';

const W = 960;
const H = 320;
const M = { top: 16, right: 12, bottom: 34, left: 40 };

export default function PublicationTimeline({ papers }) {
  const rows = timeline(papers);
  const max = Math.max(...rows.map((r) => r.total));
  const step = max > 20 ? 10 : 5;
  const top = Math.ceil(max / step) * step;
  const iw = W - M.left - M.right;
  const ih = H - M.top - M.bottom;
  const band = iw / rows.length;
  const bw = Math.min(band * 0.7, 56);
  const y = (v) => M.top + ih - (v / top) * ih;
  const ticks = [];
  for (let v = 0; v <= top; v += step) ticks.push(v);
  return (
    <figure className="timeline">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="timeline-title timeline-desc"
        className="timeline-svg"
      >
        <title id="timeline-title">Publications per year, by type</title>
        <desc id="timeline-desc">
          {rows
            .map(
              (r) =>
                `${r.year}: ${r.total} (${TYPE_ORDER.filter((t) => r.counts[t])
                  .map((t) => `${r.counts[t]} ${TYPE_LABEL[t].toLowerCase()}`)
                  .join(', ')})`,
            )
            .join('; ')}
        </desc>
        {ticks.map((v) => (
          <g key={v}>
            <line x1={M.left} x2={W - M.right} y1={y(v)} y2={y(v)} className="timeline-grid" />
            <text x={M.left - 8} y={y(v) + 4} textAnchor="end" className="timeline-axis">
              {v}
            </text>
          </g>
        ))}
        {rows.map((r, i) => {
          const x = M.left + i * band + (band - bw) / 2;
          let acc = 0;
          return (
            <g key={r.year}>
              {TYPE_ORDER.map((t) => {
                const n = r.counts[t];
                if (!n) return null;
                const y1 = y(acc + n);
                const h = y(acc) - y1;
                acc += n;
                return (
                  <g key={t}>
                    <rect x={x} y={y1} width={bw} height={h} className={`tl-${t}`}>
                      <title>{`${r.year}: ${n} ${TYPE_LABEL[t].toLowerCase()}${n === 1 ? '' : 's'}`}</title>
                    </rect>
                    {h >= 13 && (
                      <text
                        x={x + bw / 2}
                        y={y1 + h / 2 + 4}
                        textAnchor="middle"
                        className="timeline-seg"
                      >
                        {n}
                      </text>
                    )}
                  </g>
                );
              })}
              {r.total > 0 && (
                <text
                  x={x + bw / 2}
                  y={y(r.total) - 5}
                  textAnchor="middle"
                  className="timeline-total"
                >
                  {r.total}
                </text>
              )}
              <text x={x + bw / 2} y={H - 12} textAnchor="middle" className="timeline-axis">
                {r.year}
              </text>
            </g>
          );
        })}
      </svg>
      <TypeLegend />
    </figure>
  );
}
