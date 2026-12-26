import Menu from './Menu.svelte';
import type { ContextMenuHandle } from './context.js';
type ContextMenu = ContextMenuHandle;
const ContextMenu = Menu;
export default ContextMenu;
import NativeItem from './MenuItem.svelte';
import type { ComponentConstructorOptions, ComponentProps, SvelteComponent } from 'svelte';
type ItemProps = ComponentProps<typeof NativeItem>;
// Svelte's checker reads forwarded legacy on:click events from the instance signature.
export const Item = NativeItem as typeof NativeItem & {
  new (
    options: ComponentConstructorOptions<ItemProps>,
  ): SvelteComponent<ItemProps, { click: MouseEvent }, { default: {} }>;
};
export { default as Settings } from './Settings.js';
export { default as Header } from './Header.svelte';
export { default as Divider } from './Divider.svelte';
export { default as Submenu } from './Submenu.svelte';
export { default as CheckboxItem } from './CheckboxItem.svelte';
export { default as DropdownMenu } from './DropdownMenu.svelte';
export * from './stores.js';
export type { ContextMenuMouseEvent } from './ContextMenuMouseEvent.js';
export type { ContextMenuHandle, MenuProps } from './context.js';
export type * from 'popright';
