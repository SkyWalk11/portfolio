<svelte:options customElement="svelte-live-feed" />

<script lang="ts">
  import { prefersReducedMotion } from 'svelte/motion';
  import { fly } from 'svelte/transition';
  import { createFeed } from '../lib/feed';

  let { href = '/demo/svelte/' }: { href?: string } = $props();

  // Own feed instance (the widget runs on the shell page, not inside the Kit app).
  const feed = createFeed(7);
  const { events, summary } = feed;
  $effect(() => feed.start());

  const ms = (d: number) => (prefersReducedMotion.current ? 0 : d);
  const latest = $derived($events.slice(0, 5));
  const max = $derived(Math.max(1, ...$summary.spark));
  const points = $derived(
    $summary.spark.map((v, i) => `${(i / 29) * 300},${48 - (v / max) * 44}`).join(' '),
  );
</script>

<div class="w">
  <div class="stats">
    <span><strong>{$summary.total}</strong> events</span>
    <span><strong>{$summary.perMinute}</strong> last 60 s</span>
    <span><strong>${$summary.revenue.toFixed(2)}</strong> revenue</span>
  </div>
  <svg
    viewBox="0 0 300 52"
    preserveAspectRatio="none"
    role="img"
    aria-label="Events per second, last 30 seconds"
  >
    <polyline {points} />
  </svg>
  <ol>
    {#each latest as e, i (e.id)}
      <li
        style:transform={`translateY(${i * 34}px)`}
        in:fly={{ y: -10, opacity: 1, duration: ms(250) }}
      >
        <span class="t t-{e.type}">{e.type}</span>
        {e.path} <span class="m">{e.country}</span>
      </li>
    {/each}
  </ol>
  <a {href}>Open the full SvelteKit demo →</a>
</div>

<style>
  .w {
    font: 14px/1.4 var(--pf-font-sans, system-ui);
    color: var(--pf-text, #0f172a);
    display: grid;
    gap: 10px;
  }
  .stats {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    color: var(--pf-muted, #475569);
  }
  .stats strong {
    color: var(--pf-text, #0f172a);
    font-family: var(--pf-font-mono, monospace);
  }
  svg {
    width: 100%;
    height: 52px;
  }
  polyline {
    fill: none;
    stroke: var(--pf-primary, #2563eb);
    stroke-width: 2;
    vector-effect: non-scaling-stroke;
  }
  ol {
    list-style: none;
    margin: 0;
    padding: 0;
    position: relative;
    height: 170px; /* 5 rows × 34px; rows move by transform, so the shell page never shifts */
    overflow: hidden;
  }
  li {
    position: absolute;
    inset: 0 0 auto 0;
    height: 30px;
    box-sizing: border-box;
    transition: transform 0.25s;
    display: flex;
    align-items: center;
    gap: 8px;
    background: var(--pf-surface, #fff);
    border: 1px solid var(--pf-border, #e2e8f0);
    border-radius: 10px;
    box-shadow: var(--pf-shadow-card);
    padding: 4px 10px;
    font-size: 12px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  /* same tones as the app's pf-badge--* (see #lib/tone.ts) */
  .t {
    padding: 1px 8px;
    border-radius: 999px;
    font: 600 10px/1.6 var(--pf-font-sans, system-ui);
    color: var(--pf-info, #1d4ed8);
    background: var(--pf-info-soft, #dbeafe);
  }
  .t-signup {
    color: var(--pf-violet, #7c3aed);
    background: var(--pf-violet-soft, #ede9fe);
  }
  .t-purchase {
    color: var(--pf-success, #15803d);
    background: var(--pf-success-soft, #dcfce7);
  }
  .t-error {
    color: var(--pf-danger, #b91c1c);
    background: var(--pf-danger-soft, #fee2e2);
  }
  .m {
    color: var(--pf-muted, #475569);
  }
  a {
    color: var(--pf-primary, #2563eb);
    font-weight: 600;
    text-decoration: none;
  }
  a:hover {
    text-decoration: underline;
  }
  a:focus-visible {
    outline: 2px solid var(--pf-accent, #0369a1);
    outline-offset: 2px;
  }
  @media (prefers-reduced-motion: reduce) {
    li {
      animation: none !important;
    }
  }
</style>
