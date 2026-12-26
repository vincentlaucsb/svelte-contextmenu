<script lang="ts">
  import Code from '../../../site/Code.svelte';
  const sample = (legacy: boolean) => `<script lang="ts">
  import Menu, { Item, type ContextMenuHandle } from 'svelte-contextmenu';
  let menu: ContextMenuHandle;
  function copy() { console.log('Copy') }
<\/script>
<button ${legacy ? 'on:' : 'on'}contextmenu={e => menu.show(e)}>Actions</button>
<Menu bind:this={menu}>
  <Item ${legacy ? 'on:' : 'on'}click={copy}>Copy</Item>
</Menu>`;
</script>

<h1>Migrating from v1</h1>
<p>
  Keep <a
    href="https://github.com/vincentlaucsb/svelte-contextmenu/tree/b63c2fcd7cab69f3d139f6f771a63a37ed6585ae"
  >
    1.0.3
  </a> for older Svelte apps. Use classes instead of ul/li selectors or the old portal ID. Replace internal currentMenu
  access with the bound isOpen property.
</p>
<h2 id="events"><a href="#events">Legacy and modern handlers</a></h2>
<div class="split"><Code code={sample(true)} /><Code code={sample(false)} /></div>
<p>
  Keep createHandler(), deferred show(event), Item.Class and Settings.DefaultCss(). Move to callback props
  when adopting runes. Use the actual item button or link for styles.
</p>
