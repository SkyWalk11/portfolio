<script lang="ts">
  import '@pf/ui-tokens/tokens.css';
  import '@pf/ui-kit/app.css';
  import '../app.css';
  import { onMount, type Snippet } from 'svelte';
  import { MediaQuery } from 'svelte/reactivity';
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import logo from '@pf/ui-kit/logo.svg?url';
  import { feed } from '#lib/feed.ts';
  import Icon from '#lib/Icon.svelte';

  let { children }: { children: Snippet } = $props();
  const { running, rate } = feed;

  const home = resolve('/').replace(/demo\/svelte\/?$/, '');
  const links = [
    { id: '/', href: resolve('/'), label: 'Overview', icon: 'dashboard' },
    { id: '/events', href: resolve('/events'), label: 'Events', icon: 'pulse' },
    {
      id: '/how-its-built',
      href: resolve('/how-its-built'),
      label: "How it's built",
      icon: 'code',
    },
  ];
  const soon = [
    { label: 'Funnels', icon: 'filter' },
    { label: 'Alerts', icon: 'bell' },
  ];

  let open = $state(false);
  const mobile = new MediaQuery('max-width: 900px', false);
  const close = () => (open = false);

  onMount(() => {
    void import('@pf/demo-bar/element'); // browser-only custom element
    return feed.start();
  });
</script>

<svelte:window onkeydown={(e) => open && e.key === 'Escape' && close()} />

<pf-demo-bar
  stack="SvelteKit (static)"
  version={`${__KIT_VERSION__} · Svelte ${__SVELTE_VERSION__}`}
  {home}
></pf-demo-bar>

<div class="pf-app" data-nav-open={open || undefined}>
  <aside class="pf-sidebar" id="sidebar" aria-label="Main" inert={mobile.current && !open}>
    <a href={resolve('/')} class="pf-brand" onclick={close}>
      <img src={logo} alt="" width="36" height="36" />
      <span><strong>Pulse</strong><small>Live analytics</small></span>
    </a>
    <nav class="pf-nav" aria-label="Pages">
      {#each links as l (l.href)}
        <a
          href={l.href}
          class="pf-nav__item"
          aria-current={page.route.id === l.id ? 'page' : undefined}
          onclick={close}
        >
          <Icon name={l.icon} />
          {l.label}
        </a>
      {/each}
      <p class="pf-nav__label">Coming soon</p>
      {#each soon as s (s.label)}
        <span class="pf-nav__item" aria-disabled="true">
          <Icon name={s.icon} />
          {s.label}
          <span class="pf-soon">Soon</span>
        </span>
      {/each}
    </nav>
    <div class="pf-sidebar__footer">
      <div class="pf-sidebar__card">
        <strong>Simulated stream</strong><br />Events are generated in your browser; nothing is
        tracked.
      </div>
      <div class="pf-user">
        <span class="pf-avatar">DA</span>
        <span>Demo Admin<small>Analyst</small></span>
      </div>
    </div>
  </aside>
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <div class="pf-scrim" onclick={close}></div>
  <div class="pf-main">
    <header class="pf-topbar">
      <button
        type="button"
        class="pf-btn pf-btn--icon pf-btn--ghost pf-menu-btn"
        aria-label="Open navigation"
        aria-controls="sidebar"
        aria-expanded={open}
        onclick={() => (open = true)}
      >
        <Icon name="menu" />
      </button>
      <span class="pf-badge live {$running ? 'pf-badge--success' : 'pf-badge--warning'}">
        <span class="pf-dot" class:pulse={$running}></span>
        {$running ? 'Live' : 'Paused'}
      </span>
      <div class="pf-topbar__end">
        <label class="rate">
          <span class="rate__label">Events/s <strong>{$rate}</strong></span>
          <input
            type="range"
            aria-label="Events/s"
            min="1"
            max="20"
            value={$rate}
            oninput={(e) => feed.setRate(+e.currentTarget.value)}
          />
        </label>
        <button type="button" class="pf-btn" onclick={feed.toggle} aria-pressed={!$running}>
          <Icon name={$running ? 'pause' : 'play'} />
          {$running ? 'Pause' : 'Resume'}
        </button>
      </div>
    </header>
    <main class="pf-content">
      {@render children()}
    </main>
  </div>
</div>
