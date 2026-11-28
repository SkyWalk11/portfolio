<script lang="ts">
  import { feed, type EventType } from '#lib/feed.ts';
  import Icon from '#lib/Icon.svelte';
  import { TONE } from '#lib/tone.ts';

  const { events } = feed;
  let filter = $state<EventType | 'all'>('all');
  // The table shows a snapshot; new events wait behind a button so rows never jump while you
  // read them (and the page has no layout shift while the stream runs).
  let shownUpTo = $state(0);
  const visible = $derived($events.filter((e) => e.id <= shownUpTo));
  const pending = $derived($events.length ? Math.max(0, ($events[0]?.id ?? 0) - shownUpTo) : 0);
  const rows = $derived(filter === 'all' ? visible : visible.filter((e) => e.type === filter));
  const showNew = () => (shownUpTo = $events[0]?.id ?? 0);
  const time = (at: number) => new Date(at).toLocaleTimeString([], { hour12: false });
</script>

<svelte:head><title>Events · Pulse (SvelteKit demo)</title></svelte:head>

<div class="pf-page-head">
  <div>
    <h1>Events</h1>
    <p>
      A second prerendered route (<code>/events/index.html</code>). The store lives in a module, so
      events keep flowing across client-side navigation; a full reload starts a fresh stream.
    </p>
  </div>
</div>

<section class="pf-card" aria-labelledby="log-title">
  <div class="pf-card__head">
    <div>
      <h2 id="log-title" class="pf-card__title">Event log</h2>
      <p class="pf-card__sub">A snapshot: new events wait behind the button so rows never jump.</p>
    </div>
    <div class="log-controls">
      <label class="filter">
        <span class="pf-sr-only">Filter by type</span>
        <select class="pf-select" bind:value={filter}>
          <option value="all">All types</option>
          <option value="pageview">pageview</option>
          <option value="signup">signup</option>
          <option value="purchase">purchase</option>
          <option value="error">error</option>
        </select>
      </label>
      <button
        type="button"
        class="pf-btn pf-btn--primary"
        onclick={showNew}
        disabled={pending === 0}
      >
        <Icon name="download" />
        {pending === 0 ? 'Up to date' : `Show ${pending} new event${pending === 1 ? '' : 's'}`}
      </button>
    </div>
  </div>

  <div class="pf-table-wrap">
    <table class="pf-table">
      <caption class="pf-sr-only">Latest {rows.length} events</caption>
      <thead>
        <tr>
          <th scope="col">#</th><th scope="col">Time</th><th scope="col">Type</th><th scope="col">
            Path
          </th><th scope="col">Country</th><th scope="col" class="pf-num">Amount</th>
        </tr>
      </thead>
      <tbody>
        {#each rows as e (e.id)}
          <tr>
            <td class="mono">{e.id}</td>
            <td class="mono">{time(e.at)}</td>
            <td><span class="pf-badge pf-badge--{TONE[e.type]}">{e.type}</span></td>
            <td>{e.path}</td>
            <td>{e.country}</td>
            <td class="pf-num">{e.amount ? `$${e.amount.toFixed(2)}` : '—'}</td>
          </tr>
        {:else}
          <tr>
            <td colspan="6">
              <div class="pf-empty">
                <Icon name="pulse" />No events shown yet — press “Show new events”.
              </div>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</section>
