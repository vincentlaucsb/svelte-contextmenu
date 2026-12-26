# svelte-contextmenu

Svelte 5 context menus and anchored dropdowns. Render components directly or pass Popright items. Install the beta with `npm install svelte-contextmenu@next`. [v1.0.3](https://github.com/vincentlaucsb/svelte-contextmenu/tree/b63c2fcd7cab69f3d139f6f771a63a37ed6585ae) remains on latest for Svelte 3 and 4.

```svelte
<script lang="ts">
  import Menu, { Item, Divider, Settings, type ContextMenuHandle } from 'svelte-contextmenu';
  let menu: ContextMenuHandle;
  let copies = $state(0);
  let autosave = $state(false);
  const settings = Settings.DefaultCss();
  settings.Item.Class.push('fw-bold');
</script>

<button onclick={e => menu.show(e)} oncontextmenu={e => menu.show(e)}
  onkeydown={e => { if (e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10')) menu.show(e) }}>
  Actions
</button>
<Menu bind:this={menu} {settings}>
  <Item onclick={() => copies++}>Copy <strong>{copies}</strong></Item>
  <Item href="/help" target="_blank" rel="noopener">Help</Item>
  <Divider />
  <Item autoclose={false} onclick={() => autosave = !autosave}>Toggle</Item>
  <div data-autoclose="false">
    <label><input type="checkbox" bind:checked={autosave} /> Autosave</label>
  </div>
</Menu>
```

Use Svelte 5.30+ in the 5.x line. The published beta.1 peer range also allows older compilers. See [SSR compatibility](MIGRATION.md#ssr-compatibility) before upgrading.

Bind the handle once and call show from any number of triggers. createHandler() returns the same handler. Call open({target, x, y, context}), close() or read isOpen. Coordinates are viewport pixels. Call the handle after mounting. DropdownMenu anchors to the target. Header, CheckboxItem with bind:checked, Item with shortcut or variant="danger", and Submenu with label compose alongside arbitrary markup. One child submenu level is supported. CheckboxItem stays open by default. Keep native controls outside command buttons.

## Data menus

```svelte
<script lang="ts">
  import ContextMenu from 'svelte-contextmenu';
  let menu: ContextMenu;
  let result = $state('');
</script>

<button onclick={e => menu.show(e)}>Actions</button>
<ContextMenu bind:this={menu}
  items={context => [
    { id: 'copy', label: context.target?.textContent || 'Copy', shortcut: 'Ctrl+C' },
    { type: 'separator' },
    { id: 'delete', label: 'Delete', variant: 'danger' }
  ]}
  onSelect={({id}) => result = id} />
<p>{result}</p>
```

Items and children are mutually exclusive. A synchronous resolver runs on opening. Use Popright actions, labels, headers, separators and one level of submenus. The core data renderer skips radio and checkbox descriptors. Use component children for inputs and anchors. Item autoclose or a data action's closeOnSelect overrides the menu prop, which overrides Behavior.CloseOnSelect. The other behavior props are closeOnEscape and closeOnScroll. These three settings default to true.

## Styling

```ts
import { Settings, defaultSettings } from 'svelte-contextmenu';
const local = Settings.DefaultCss().clone();
local.Item.Class.push('bold');
local.Item.DangerClass = ['destructive'];
local.Behavior.CloseOnScroll = false;
// Set global defaults from a client entry point only.
defaultSettings.set(local);
```

- Local settings replace the store. Change arrays before use, reassign a cloned prop or call defaultSettings.update after editing. Menu.Class and Menu.VisibleClass style the root and its open state. Item.Class targets the button or link. Item.ActiveClass, DisabledClass and DangerClass reflect state. Divider, Header, Shortcut, Icon and Submenu also expose Class.
- new Settings() keeps structural classes. Settings.DefaultCss() supports --ctx-menu-background, --ctx-menu-color, --ctx-menu-border, --ctx-menu-border-radius, --ctx-menu-font-size, --ctx-menu-padding, --ctx-menu-hover-bg, --ctx-menu-item-padding and --ctx-menu-divider-color/size/margin. Set variables on a global menu class or body because menus portal to body.
- For Bootstrap install bootstrap@5, import 'bootstrap/dist/css/bootstrap.min.css' and use Settings.BootstrapCss(). For Popright install popright@^0.2.0, import 'popright/styles.css' and use Settings.PoprightCss(). Theme.Mode accepts automatic, light, dark or system. Scope vendor CSS when mixing themes. The package imports neither stylesheet.
- useBootstrap(), useDefaultStyles() and usePoprightStyles() replace client defaults. See [migration](MIGRATION.md) for legacy on:click, class names, changed DOM and removed internals.

## Development

Run `npm ci`, `npx playwright install chromium`, `npm run package`, `npm test`, `npm run check` and `npm run test:site`. The last command checks the production build below /svelte-contextmenu/. For root hosting run `npm run build` then `npm run preview`. Use `npm run dev` for the [docs](http://localhost:5173/docs/), [examples](http://localhost:5173/docs/examples/) and [playground](http://localhost:5173/playground/). See [release checks](RELEASE.md).
