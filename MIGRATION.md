# From 1.0.3 to 2

Baseline [b63c2fc](https://github.com/vincentlaucsb/svelte-contextmenu/tree/b63c2fcd7cab69f3d139f6f771a63a37ed6585ae) and npm 1.0.3. Node 25.9.0 and npm 11.16.0 on Windows. Ran npm ci, npm run package and npm test, then extracted npm pack svelte-contextmenu@1.0.3 and repeated npm test. Both pairs passed (Node SSR and headless Chrome).

| v1 contract | v2 decision |
|---|---|
| Default Menu, Item, Divider, Settings, defaultSettings, useBootstrap, useDefaultStyles | Preserve |
| show(event), createHandler(), bind:this, ordinary children, on:click | Preserve in Svelte 5 legacy consumers |
| DefaultCss(), BootstrapCss(), new Settings(), Item.Class, Menu.VisibleClass, CSS tokens | Preserve |
| Shared triggers, links, nested markup, forms with data-autoclose="false" | Preserve |
| Closed unstyled menu still visible without explicit CSS | Improve with structural visibility |
| Simultaneous horizontal and vertical overflow, cleanup and keyboard control | Improve |
| ul/li wrappers and #context-menu-portal | Intentional break. Target classes instead. |
| Svelte 3/4 and currentMenu internal store | Intentional break. Stay on 1.0.3 or use Svelte 5 and isOpen. |

The compatibility fixture tests actual anchors and buttons. In v1 unstyled mode, waiting for a hidden root timed out after the show class was removed. Adding .context-menu:not(.show) { display:none } in the v1 fixture allowed all four screenshots. The default surface was rgb(238,238,238), custom rgb(24,48,68), and unstyled transparent. Bootstrap supplied dropdown-item. The Sable store pattern also applied context-divider and the open-only context-menu-active class.

## SSR compatibility

Use Svelte 5.30.0 or newer in the 5.x series. Beta.1 permits 5.20 in its peer range. On Windows with esrap 1.4.9, the SSR fixture failed on Svelte 5.20.0, 5.20.1 and 5.25.0. A minimal component with a bound child prop reproduced an undefined `$$render_inner` in generated server code without any menu import. The packaged fixture passed SSR and Chromium hydration on 5.30.0 and 5.63.0. The next release raises the peer floor to the earliest passing version tested with those dependencies.

Use deferred handlers to avoid evaluating a handle during server rendering.

```svelte
<!-- Legacy -->
<button on:contextmenu={e => menu.show(e)}>Options</button>
<Menu bind:this={menu}><Item on:click={copy}>Copy</Item></Menu>
<!-- Runes -->
<button oncontextmenu={e => menu.show(e)}>Options</button>
<Menu bind:this={menu}><Item onclick={copy}>Copy</Item></Menu>
```
