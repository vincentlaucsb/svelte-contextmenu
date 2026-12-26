<script lang="ts">
  import { untrack } from 'svelte';
  import {
    createContextMenu,
    createHeadlessMenu,
    type OpenInput,
    type HeadlessMenuInstance,
    type ContextMenuInstance,
  } from 'popright';
  import { defaultSettings } from './stores.js';
  import { resolveSettings } from './Settings.js';
  import Surface from './Surface.svelte';
  import type { MenuProps } from './context.js';
  let props: MenuProps = $props();
  let settings = $derived((props.settings ?? $defaultSettings).clone());
  let config = $derived({
    ...resolveSettings(settings, props),
    placement: props.dropdown ? ('target' as const) : ('cursor' as const),
    menuType: props.dropdown ? ('dropdown' as const) : ('context' as const),
    zIndex: 9999,
  });
  let surface: ReturnType<typeof Surface> | undefined = $state();
  let instance: HeadlessMenuInstance | ContextMenuInstance | undefined;
  let opened = $state(false as boolean);
  let last: OpenInput = {};
  export { opened as isOpen };
  export function close() {
    instance?.close();
  }
  export function open(input: OpenInput = {}) {
    last = input;
    instance?.open(input);
  }
  export function show(event: MouseEvent | KeyboardEvent) {
    event.preventDefault();
    const target =
      event.currentTarget instanceof Element
        ? event.currentTarget
        : event.target instanceof Element
          ? event.target
          : undefined;
    const rect = target?.getBoundingClientRect();
    const keyboard =
      !('clientX' in event) || (event.clientX === 0 && event.clientY === 0 && event.detail === 0);
    open({
      target,
      triggerEvent: event,
      x: keyboard ? rect?.left : event.clientX,
      y: keyboard ? rect?.bottom : event.clientY,
    });
  }
  export function createHandler() {
    return show;
  }
  function refresh() {
    if (instance && 'refresh' in instance) instance.update({});
  }
  let data = $derived(props.items !== undefined);
  $effect(() => {
    const host = surface;
    const useData = data;
    if (!useData && !host) return;
    const options = {
      ...untrack(() => config),
      onOpen({ root }: import('popright').MenuOpenEvent) {
        root.setAttribute('aria-label', props.label ?? 'Actions');
        opened = true;
      },
      onClose() {
        opened = false;
      },
      onSelect: (event: import('popright').MenuSelectEvent) => props.onSelect?.(event),
    };
    const menu = useData
      ? createContextMenu({ ...options, items: untrack(() => props.items!), trigger: 'manual' })
      : createHeadlessMenu({ ...options, ...host!.surface() });
    instance = menu;
    return () => {
      menu.destroy();
      instance = undefined;
    };
  });
  $effect(() => {
    const opts = config,
      items = props.items;
    if (items !== undefined && props.children)
      throw new Error('Supply either items or children, never both.');
    untrack(() => {
      if (!instance) return;
      if ('refresh' in instance) instance.update(opts);
      else if (items) {
        const wasOpen = instance.isOpen;
        if (wasOpen) instance.close();
        instance.update({ ...opts, items });
        if (wasOpen) instance.open({ ...last, triggerEvent: undefined });
      }
    });
  });
</script>

{#if !data && props.children}
  <Surface bind:this={surface} {settings} label={props.label ?? 'Actions'} {refresh}>
    {@render props.children()}
  </Surface>
{/if}

<style>
  :global(.context-menu.context-menu-default) {
    background: var(--ctx-menu-background, #eee);
    color: var(--ctx-menu-color, #212121);
    border: var(--ctx-menu-border, 1px solid #aaa);
    border-radius: var(--ctx-menu-border-radius, 0.25rem);
    font-size: var(--ctx-menu-font-size, inherit);
    padding: var(--ctx-menu-padding, 0.25rem 0);
    box-sizing: border-box;
    margin: 0;
    white-space: nowrap;
    max-width: calc(100vw - 16px);
  }
  :global(.context-menu-item.context-menu-default) {
    display: flex;
    align-items: center;
    gap: 0.75em;
    text-decoration: none;
    text-align: inherit;
    padding: var(--ctx-menu-item-padding, 0.375rem 0.5rem);
    width: 100%;
    cursor: pointer;
    font: inherit;
    color: inherit;
    background: transparent;
    border: none;
    box-sizing: border-box;
  }
  :global(.context-menu-item.context-menu-default:is(:hover, [data-active])) {
    background: var(--ctx-menu-hover-bg, #ddd);
  }
  :global(.context-menu-default .context-menu-disabled) {
    opacity: 0.55;
    cursor: default;
  }
  :global(.context-menu-default .context-menu-danger) {
    color: var(--ctx-menu-danger, #b02323);
  }
  :global(.context-menu-default .context-menu-shortcut) {
    margin-inline-start: auto;
    font-size: 0.85em;
  }
  :global(.context-menu-default .context-menu-header) {
    padding: 0.4em 0.6em;
    font-weight: bold;
  }
  :global(.context-menu-divider.context-menu-default) {
    border: 0;
    background: var(--ctx-menu-divider-color, #aaa);
    height: var(--ctx-menu-divider-size, 1px);
    margin: var(--ctx-menu-divider-margin, 0.5rem 0);
  }
</style>
