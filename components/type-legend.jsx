import { LEGEND_ORDER, TYPE_LABEL } from '@/lib/analytics.mjs';

// Colour legend for publication types (same colours in the timeline and the list).
export default function TypeLegend({ counts, active, onToggle }) {
  return (
    <div className="type-legend">
      <span className="type-legend-title">Legend:</span>
      <ul>
        {LEGEND_ORDER.map((t) => {
          const body = (
            <>
              <span className={`swatch tl-${t}`} aria-hidden="true" /> {TYPE_LABEL[t]}
              {counts && <span className="count"> {counts[t] || 0}</span>}
            </>
          );
          return (
            <li key={t}>
              {onToggle ? (
                <button
                  type="button"
                  aria-pressed={active === t}
                  onClick={() => onToggle(active === t ? '' : t)}
                >
                  {body}
                </button>
              ) : (
                body
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
