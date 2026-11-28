/** Tiny trend line for KPI cards; colour comes from the card's --pf-kpi-color. */
export function Sparkline({ data, label }: { data: number[]; label: string }) {
  const W = 120;
  const H = 36;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const span = max - min || 1;
  const pts = data
    .map(
      (v, i) => `${(i / Math.max(1, data.length - 1)) * W},${H - 3 - ((v - min) / span) * (H - 6)}`,
    )
    .join(' ');
  return (
    <svg
      className="pf-kpi__spark"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      role="img"
      aria-label={label}
    >
      <polygon points={`0,${H} ${pts} ${W},${H}`} fill="currentColor" opacity="0.12" />
      <polyline
        points={pts}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
