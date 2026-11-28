<script lang="ts">
  const rows: [string, string][] = [
    ['Svelte', __SVELTE_VERSION__],
    ['SvelteKit', __KIT_VERSION__],
    ['adapter-static', __ADAPTER_VERSION__],
    ['Vite', __VITE_VERSION__],
  ];
</script>

<section class="pf-card" aria-labelledby="built-title">
  <h2 id="built-title" class="pf-card__title">How it's built</h2>
  <dl class="versions">
    {#each rows as [k, v] (k)}
      <div>
        <dt>{k}</dt>
        <dd><code>{v}</code></dd>
      </div>
    {/each}
  </dl>
  <ul class="pf-muted built-list">
    <li>
      <strong>Static hosting:</strong> <code>@sveltejs/adapter-static</code> prerenders every route
      to HTML (<code>prerender = true</code>, <code>trailingSlash = 'always'</code>) with
      <code>paths.base = '/demo/svelte'</code>.
    </li>
    <li>
      <strong>State:</strong> <code>writable</code> / <code>derived</code> stores in a plain module;
      components read them with <code>$store</code> and runes (<code>$derived</code>,
      <code>Tween</code>).
    </li>
    <li>
      <strong>Motion:</strong> <code>animate:flip</code>, <code>in:fly</code> and tweened counters;
      all honour
      <code>prefers-reduced-motion</code>.
    </li>
    <li>
      <strong>Widget:</strong> a second Vite build compiles one component as a custom element,
      <code>&lt;svelte-live-feed&gt;</code>, embedded on the portfolio home page.
    </li>
  </ul>
  <p><a href={__SOURCE_URL__}>Source on GitHub</a></p>
</section>
