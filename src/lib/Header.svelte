<script lang="ts">
  import type { Snippet } from 'svelte';
  import { scope } from './context.js';
  const ctx = scope();
  let { children }: { children: Snippet } = $props();
</script>

<div role="presentation" class={ctx.settings.Header.Class}>{@render children()}</div>
