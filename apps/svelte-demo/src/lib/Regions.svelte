<script lang="ts">
  import { fade } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  import type { FeedEvent } from './feed.ts';

  let { events }: { events: FeedEvent[] } = $props();

  // Hand-placed on a cropped equirectangular grid (lon −130…160, lat −45…65), nudged apart
  // where SE Asia would overlap. ponytail: stylised, not a real map projection.
  const PLACES: Record<string, { x: number; y: number; name: string }> = {
    US: { x: 70, y: 80, name: 'United States' },
    FR: { x: 250, y: 66, name: 'France' },
    DE: { x: 300, y: 38, name: 'Germany' },
    KR: { x: 505, y: 62, name: 'South Korea' },
    JP: { x: 556, y: 92, name: 'Japan' },
    LA: { x: 462, y: 106, name: 'Laos' },
    TH: { x: 420, y: 146, name: 'Thailand' },
    VN: { x: 500, y: 150, name: 'Vietnam' },
    SG: { x: 452, y: 196, name: 'Singapore' },
    AU: { x: 532, y: 250, name: 'Australia' },
  };

  const counts = $derived.by(() => {
    const m: Record<string, number> = {};
    for (const e of events) m[e.country] = (m[e.country] ?? 0) + 1;
    return m;
  });
  const max = $derived(Math.max(1, ...Object.values(counts)));
  const radius = (n: number) => (n ? 4 + Math.sqrt(n / max) * 11 : 0);
  const busiest = $derived(Object.entries(counts).sort((a, b) => b[1] - a[1])[0]);
</script>

<svg
  viewBox="0 0 600 300"
  class="pf-chart regions"
  role="img"
  aria-label={`Events by country: ${
    Object.entries(counts)
      .map(([c, n]) => `${PLACES[c]?.name ?? c} ${n}`)
      .join(', ') || 'none yet'
  }`}
>
  <defs>
    <pattern id="regions-dots" width="12" height="12" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.2" class="regions__grid" />
    </pattern>
  </defs>
  <rect width="600" height="300" rx="12" fill="url(#regions-dots)" />
  {#each [60, 120, 180, 240] as y (y)}
    <line x1="0" x2="600" y1={y} y2={y} class="pf-chart__grid" />
  {/each}
  {#each Object.entries(PLACES) as [code, p] (code)}
    {@const n = counts[code] ?? 0}
    <g class="regions__place">
      <circle cx={p.x} cy={p.y} r={radius(n) + 6} class="regions__halo" style:r={radius(n) + 6} />
      <circle cx={p.x} cy={p.y} class="regions__dot" style:r={Math.max(3, radius(n))} />
      {#if n}
        <text
          x={p.x + radius(n) + 5}
          y={p.y + 4}
          text-anchor="start"
          class="regions__label"
          in:fade={{ duration: prefersReducedMotion.current ? 0 : 300 }}
        >
          {code} · {n}
        </text>
      {/if}
    </g>
  {/each}
</svg>
<p class="pf-muted pf-small">
  {#if busiest}
    Busiest right now: <strong>{PLACES[busiest[0]]?.name ?? busiest[0]}</strong> with {busiest[1]} of
    the last {events.length} events. Dot size is bound straight to the store.
  {:else}
    Waiting for events…
  {/if}
</p>
