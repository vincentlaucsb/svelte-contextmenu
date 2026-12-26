<script lang="ts">
  import { onMount, type Snippet } from 'svelte';
  import { scope, branches } from './context.js';
  import Surface from './Surface.svelte';
  const id = $props.id();
  const ctx = scope();
  let {
    label,
    children,
    disabled = false,
  }: { label: string; children: Snippet; disabled?: boolean } = $props();
  let trigger: HTMLButtonElement;
  let child: ReturnType<typeof Surface>;
  onMount(() => {
    if (ctx.child) throw new Error('Popright supports one submenu level');
    branches.set(trigger, child.surface());
    return () => {
      branches.delete(trigger);
    };
  });
</script>

<button
  type="button"
  bind:this={trigger}
  {id}
  data-command=""
  data-active={ctx.active === id ? '' : undefined}
  {disabled}
  tabindex={ctx.mixed ? undefined : -1}
  role={ctx.mixed ? undefined : 'menuitem'}
  aria-haspopup="menu"
  aria-expanded="false"
  class={[
    ctx.settings.Item.Class,
    ctx.active === id && ctx.settings.Item.ActiveClass,
    disabled && ctx.settings.Item.DisabledClass,
  ]}
>
  {label} <span aria-hidden="true">›</span>
</button>
<Surface bind:this={child} settings={ctx.settings} refresh={ctx.refresh} child {label}>
  {@render children()}
</Surface>
