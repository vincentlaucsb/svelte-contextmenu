<script lang="ts">
  import type { Snippet } from 'svelte';
  import Item from './MenuItem.svelte';
  let {
    checked = $bindable(false),
    children,
    autoclose = false,
    disabled = false,
    onchange,
  }: {
    checked?: boolean;
    children: Snippet;
    autoclose?: boolean;
    disabled?: boolean;
    onchange?: (checked: boolean) => void;
  } = $props();
</script>

<Item
  {disabled}
  {autoclose}
  {checked}
  onclick={() => {
    checked = !checked;
    onchange?.(checked);
  }}
>
  <span aria-hidden="true">{checked ? '✓' : '○'}</span>{@render children()}
</Item>
