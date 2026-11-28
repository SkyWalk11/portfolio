<script lang="ts">
  import sprite from '@pf/ui-kit/icons.svg?url';

  let { name }: { name: string } = $props();
</script>

<svg class="pf-icon" aria-hidden="true"><use href={`${sprite}#${name}`} /></svg>
