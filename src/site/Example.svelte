<script lang="ts">
  import { base } from '$app/paths';
  import Preview from './Preview.svelte';
  import Code from './Code.svelte';
  import { defaults, hash, source, validate, type Example } from './model.js';
  let {
    options = {},
    edge = false,
    link = true,
  }: { options?: Partial<Example>; edge?: boolean; link?: boolean } = $props();
  const m = $derived(validate({ ...defaults, ...options }));
</script>

<div class="split"><Preview {m} {edge} /><Code code={source(m)} /></div>
{#if link}<a class="go" href={base + '/playground/' + hash(m)}>Open in playground ↗</a>{/if}
