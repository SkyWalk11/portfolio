<script lang="ts">
  import HowBuilt from '#lib/HowBuilt.svelte';
  import Infographic from '#lib/Infographic.svelte';
</script>

<svelte:head><title>How it's built · SvelteKit demo</title></svelte:head>

<div class="pf-page-head">
  <div>
    <h1>How it's built</h1>
    <p>SvelteKit prerenders every route; Svelte compiles the reactivity away at build time.</p>
  </div>
</div>
<Infographic />
<HowBuilt />
