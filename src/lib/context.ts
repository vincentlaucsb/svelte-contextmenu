import type { Snippet } from 'svelte';
import { getContext } from 'svelte';
import type { LiveSurface, MenuSelectEvent, MenuItemsInput, OpenInput } from 'popright';
import type Settings from './Settings.js';

export interface ContextMenuHandle {
  show(event: MouseEvent | KeyboardEvent): void;
  createHandler(): (event: MouseEvent | KeyboardEvent) => void;
  open(input?: OpenInput): void;
  close(): void;
  readonly isOpen: boolean;
}
export type MenuProps = {
  settings?: Settings | null;
  dropdown?: boolean;
  label?: string;
  onSelect?: (event: MenuSelectEvent) => void;
  closeOnSelect?: boolean;
  closeOnEscape?: boolean;
  closeOnScroll?: boolean;
} & ({ items: MenuItemsInput; children?: never } | { items?: never; children: Snippet });

export const scopeKey = Symbol('context menu');
export interface Scope {
  readonly settings: Settings;
  readonly active: string | undefined;
  readonly mixed: boolean;
  readonly child: boolean;
  refresh?: () => void;
}
export function scope() {
  return getContext<Scope>(scopeKey);
}
export const branches = new WeakMap<HTMLElement, LiveSurface>();
