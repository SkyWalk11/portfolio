<script lang="ts">
  import { fly } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  import { feed } from './feed';

  const { summary } = feed;
  const steps = [
    { label: '.svelte file', sub: 'markup + <script>', when: 'build' },
    { label: 'Svelte compiler', sub: 'runs in Vite', when: 'build' },
    { label: 'plain JS', sub: 'no virtual DOM', when: 'build' },
    { label: 'store.update()', sub: 'new event arrives', when: 'runtime' },
    { label: 'derived()', sub: 'summary recomputes', when: 'runtime' },
    { label: 'text node patch', sub: 'only what changed', when: 'runtime' },
  ];

  let visible = $state(false);

  /** Svelte action: flips `visible` once the element scrolls into view. */
  function inview(node: HTMLElement) {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          visible = true;
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(node);
    return { destroy: () => io.disconnect() };
  }
</script>

<section class="pf-card" aria-labelledby="flow-title" use:inview>
  <h2 id="flow-title" class="pf-card__title">Compile-time reactivity</h2>
  <p class="pf-card__sub">
    Svelte does its work at build time: components become small JS modules that update the exact DOM
    nodes that depend on changed state. Here, each new event updates a store; <code>derived</code> recomputes
    the summary and only the affected text nodes change.
  </p>
  <ol class="flow" aria-label="Pipeline">
    {#if visible}
      {#each steps as s, i (s.label)}
        <li
          class="step step-{s.when}"
          in:fly={{
            y: 14,
            delay: prefersReducedMotion.current ? 0 : i * 140,
            duration: prefersReducedMotion.current ? 0 : 350,
          }}
        >
          <span class="when">{s.when}</span>
          <strong>{s.label}</strong>
          <span class="pf-muted pf-small">{s.sub}</span>
        </li>
      {/each}
    {:else}
      {#each steps as s (s.label)}<li class="step placeholder">
          <strong>{s.label}</strong>
        </li>{/each}
    {/if}
  </ol>
  <p class="pf-muted pf-small">
    Live: <code>summary.total = {$summary.total}</code> — watch it tick without a re-render of the page.
  </p>
</section>
