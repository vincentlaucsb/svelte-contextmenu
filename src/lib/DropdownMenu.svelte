<script lang="ts">
  import Menu from './Menu.svelte';
  import type { MenuProps, ContextMenuHandle } from './context.js';
  import type { OpenInput } from 'popright';
  let props: MenuProps = $props();
  let handle = $state<ContextMenuHandle>();
  const opened = $derived(handle?.isOpen ?? false);
  export { opened as isOpen };
  export function open(input: OpenInput = {}) {
    handle?.open(input);
  }
  export function show(event: MouseEvent | KeyboardEvent) {
    handle?.show(event);
  }
  export function createHandler() {
    return show;
  }
  export function close() {
    handle?.close();
  }
</script>

<Menu {...props} bind:this={handle} dropdown />
