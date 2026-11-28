type Part = { label: string; value: number; color: string };

const R = 52;
const C = 2 * Math.PI * R;

/** Ring chart drawn with stroke-dasharray segments; the legend carries the real numbers. */
export function Donut({ parts, center, sub }: { parts: Part[]; center: string; sub: string }) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  // Start offset of each segment = sum of the ones before it.
  const starts = parts.map((_, i) =>
    parts.slice(0, i).reduce((s, p) => s + (p.value / total) * C, 0),
  );
  return (
    <div className="donut">
      <svg viewBox="0 0 140 140" className="donut__svg" aria-hidden="true">
        <circle cx="70" cy="70" r={R} className="donut__track" />
        {parts.map((p, i) => {
          const len = (p.value / total) * C;
          return (
            <circle
              key={p.label}
              cx="70"
              cy="70"
              r={R}
              fill="none"
              stroke={p.color}
              strokeWidth="16"
              strokeDasharray={`${Math.max(0, len - 3)} ${C}`}
              strokeDashoffset={-(starts[i] ?? 0)}
              transform="rotate(-90 70 70)"
              strokeLinecap="round"
            />
          );
        })}
        <text x="70" y="68" textAnchor="middle" className="donut__value">
          {center}
        </text>
        <text x="70" y="86" textAnchor="middle" className="donut__sub">
          {sub}
        </text>
      </svg>
      <ul className="pf-legend">
        {parts.map((p) => (
          <li key={p.label}>
            <span className="pf-dot" style={{ color: p.color }} />
            {p.label}
            <span>{Math.round((p.value / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
