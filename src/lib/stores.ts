import { writable } from 'svelte/store';
import Settings from './Settings.js';
export const defaultSettings = writable(Settings.DefaultCss());
export function useBootstrap() {
  defaultSettings.set(Settings.BootstrapCss());
}
export function useDefaultStyles() {
  defaultSettings.set(Settings.DefaultCss());
}
export function usePoprightStyles() {
  defaultSettings.set(Settings.PoprightCss());
}
