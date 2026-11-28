<script lang="ts">
  import { Tween, prefersReducedMotion } from 'svelte/motion';
  import { resolve } from '$app/paths';
  import { fly } from 'svelte/transition';
  import { feed } from '#lib/feed.ts';
  import Icon from '#lib/Icon.svelte';
  import Regions from '#lib/Regions.svelte';
  import { TONE } from '#lib/tone.ts';

  const { events, summary } = feed;
  // Rows are absolutely positioned and moved with transform (CSS transition), in a container of
  // fixed height: the list animates but never shifts layout (keeps CLS at 0 while streaming).
  const FEED_ROWS = 8;
  const FEED_ROW = 52;
  const BAR_ROW = 40;
  const ms = (d: number) => (prefersReducedMotion.current ? 0 : d);

  const total = Tween.of(() => $summary.total, { duration: () => ms(400) });
  const perMinute = Tween.of(() => $summary.perMinute, { duration: () => ms(400) });
  const revenue = Tween.of(() => $summary.revenue, { duration: () => ms(400) });

  const latest = $derived($events.slice(0, FEED_ROWS));
  const sparkMax = $derived(Math.max(4, ...$summary.spark) * 1.15);
  const W = 600;
  const H = 200;
  const x = (i: number) => (i / ($summary.spark.length - 1)) * W;
  const y = (v: number) => H - 8 - (v / sparkMax) * (H - 24);
  const line = $derived($summary.spark.map((v, i) => `${x(i)},${y(v)}`).join(' '));
  const countryMax = $derived(Math.max(1, ...$summary.topCountries.map(([, n]) => n)));
  const time = (at: number) => new Date(at).toLocaleTimeString([], { hour12: false });

  const kpis = $derived([
    { label: 'Events', value: Math.round(total.current).toLocaleString(), icon: 'chart', tone: '' },
    {
      label: 'Last 60 s',
      value: Math.round(perMinute.current).toLocaleString(),
      icon: 'clock',
      tone: 'pf-kpi--violet',
    },
    {
      label: 'Revenue',
      value: `$${revenue.current.toFixed(2)}`,
      icon: 'bank',
      tone: 'pf-kpi--green',
    },
    {
      label: 'Error rate',
      value: `${($summary.errorRate * 100).toFixed(1)}%`,
      icon: 'alert',
      tone: 'pf-kpi--amber',
    },
  ]);
</script>

<svelte:head><title>Pulse · SvelteKit live analytics demo</title></svelte:head>

<div class="pf-page-head">
  <div>
    <h1>Overview</h1>
    <p>A simulated event stream generated in your browser, flowing through Svelte stores.</p>
  </div>
</div>

<section class="pf-kpis" aria-label="Key metrics" aria-live="off">
  {#each kpis as k (k.label)}
    <article class="pf-card pf-kpi {k.tone}">
      <span class="pf-kpi__icon"><Icon name={k.icon} /></span>
      <span class="pf-kpi__label">{k.label}</span>
      <strong class="pf-kpi__value">{k.value}</strong>
    </article>
  {/each}
</section>

<div class="pf-grid">
  <section class="pf-card pf-span-7" aria-labelledby="rate-title">
    <div class="pf-card__head">
      <div>
        <h2 id="rate-title" class="pf-card__title">Events per second</h2>
        <p class="pf-card__sub">Last 30 seconds, updated 4× a second</p>
      </div>
      <span class="pf-badge pf-badge--info">{$summary.spark.at(-1) ?? 0}/s now</span>
    </div>
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      class="pf-chart rate-chart"
      role="img"
      aria-label="Events per second, last 30 seconds"
    >
      <defs>
        <linearGradient id="rate-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="var(--pf-primary)" stop-opacity="0.3" />
          <stop offset="1" stop-color="var(--pf-primary)" stop-opacity="0" />
        </linearGradient>
      </defs>
      {#each [0.25, 0.5, 0.75] as f (f)}
        <line
          x1="0"
          x2={W}
          y1={H * f}
          y2={H * f}
          class="pf-chart__grid"
          vector-effect="non-scaling-stroke"
        />
      {/each}
      <polygon points={`0,${H} ${line} ${W},${H}`} fill="url(#rate-fill)" />
      <polyline points={line} class="pf-chart__line" vector-effect="non-scaling-stroke" />
    </svg>
  </section>

  <section class="pf-card pf-span-5" aria-labelledby="live-title">
    <div class="pf-card__head">
      <h2 id="live-title" class="pf-card__title">Live feed</h2>
      <a class="pf-card__link" href={resolve('/events')}>View all <Icon name="arrow-right" /></a>
    </div>
    <ol class="feed" style:height={`${FEED_ROWS * FEED_ROW}px`}>
      {#if latest.length === 0}
        <li class="pf-empty">Waiting for events…</li>
      {/if}
      {#each latest as e, i (e.id)}
        <li
          style:transform={`translateY(${i * FEED_ROW}px)`}
          in:fly={{ y: -12, opacity: 1, duration: ms(250) }}
        >
          <span class="pf-badge pf-badge--{TONE[e.type]}">{e.type}</span>
          <span class="feed__path">{e.path}</span>
          <span class="pf-muted pf-small">{e.country} · {time(e.at)}</span>
          {#if e.amount}<strong class="feed__amount">${e.amount.toFixed(2)}</strong>{/if}
        </li>
      {/each}
    </ol>
  </section>

  <section class="pf-card pf-span-8" aria-labelledby="regions-title">
    <div class="pf-card__head">
      <div>
        <h2 id="regions-title" class="pf-card__title">Regions</h2>
        <p class="pf-card__sub">Where the last 200 events came from</p>
      </div>
    </div>
    <Regions events={$events} />
  </section>

  <section class="pf-card pf-span-4" aria-labelledby="top-title">
    <div class="pf-card__head">
      <h2 id="top-title" class="pf-card__title">Top countries</h2>
    </div>
    <ul class="bars" style:height={`${5 * BAR_ROW}px`}>
      {#each $summary.topCountries as [country, n], i (country)}
        <li style:transform={`translateY(${i * BAR_ROW}px)`}>
          <span class="bars__code">{country}</span>
          <span class="pf-progress">
            <span style:transform={`scaleX(${n / countryMax})`}></span>
          </span>
          <span class="bars__n">{n}</span>
        </li>
      {/each}
    </ul>
    <dl class="mix">
      {#each Object.entries($summary.byType) as [type, n] (type)}
        <div>
          <dt><span class="pf-badge pf-badge--{TONE[type as keyof typeof TONE]}">{type}</span></dt>
          <dd>{n}</dd>
        </div>
      {/each}
    </dl>
  </section>
</div>
