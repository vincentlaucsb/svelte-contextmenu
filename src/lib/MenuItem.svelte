<script lang="ts">
  import { createBubbler } from 'svelte/legacy';
  import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
  import type { Snippet } from 'svelte';
  import { scope } from './context.js';
  type Props = Omit<HTMLButtonAttributes, 'onclick' | 'children' | 'type'> & {
    children: Snippet;
    href?: string;
    target?: HTMLAnchorAttributes['target'];
    rel?: string;
    download?: string | boolean;
    autoclose?: boolean;
    shortcut?: string;
    variant?: 'default' | 'danger';
    icon?: Snippet;
    checked?: boolean;
    onclick?: (event: MouseEvent) => void;
    type?: 'button' | 'submit' | 'reset';
  };
  const key = $props.id();
  let {
    children,
    href,
    onclick,
    autoclose,
    shortcut,
    variant,
    icon,
    checked,
    disabled = false,
    type = 'button',
    class: extra,
    id = key,
    ...rest
  }: Props = $props();
  const ctx = scope();
  const bubble = createBubbler();
  const active = $derived(ctx.active === id);
  function handle(event: MouseEvent) {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onclick?.(event);
    bubble('click')(event);
  }
  let attrs = $derived({
    id,
    role: ctx.mixed
      ? checked === undefined
        ? undefined
        : 'checkbox'
      : checked === undefined
        ? 'menuitem'
        : 'menuitemcheckbox',
    'aria-checked': checked,
    'aria-disabled': disabled || undefined,
    tabindex: ctx.mixed ? undefined : -1,
    'data-command': '',
    'data-active': active ? '' : undefined,
    'data-autoclose': autoclose,
    class: [
      ctx.settings.Item.Class,
      extra,
      active && ctx.settings.Item.ActiveClass,
      disabled && ctx.settings.Item.DisabledClass,
      variant === 'danger' && ctx.settings.Item.DangerClass,
    ],
    onclick: handle,
  } as const);
</script>

{#snippet content()}
  {#if icon}<span class={ctx.settings.Icon.Class} aria-hidden="true">{@render icon()}</span>{/if}
  {@render children()}
  {#if shortcut}<span class={ctx.settings.Shortcut.Class}>{shortcut}</span>{/if}
{/snippet}
{#if href}
  <a {...rest as HTMLAnchorAttributes} {...attrs} href={disabled ? undefined : href}>{@render content()}</a>
{:else}
  <button {...rest} {...attrs} {disabled} {type}>{@render content()}</button>
{/if}
