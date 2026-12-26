<script lang="ts">
  import { base } from '$app/paths';
  import Code from '../../site/Code.svelte';
  const example = `<script lang="ts">
  import Menu, { Item, type ContextMenuHandle } from 'svelte-contextmenu';
  let menu: ContextMenuHandle;
  let count = $state(0);
  function keyboard(e: KeyboardEvent) {
    if (e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10')) menu.show(e);
  }
<\/script>

<button onclick={e => menu.show(e)} onkeydown={keyboard}
  oncontextmenu={e => menu.show(e)}>Actions</button>
<Menu bind:this={menu}>
  <Item onclick={() => count++}>Copy <strong>{count}</strong></Item>
</Menu>`;
</script>

<h1>Getting started</h1>
<p>
  For Svelte 5.20 or newer in the 5.x line, install the beta with <code>
    npm install svelte-contextmenu@next
  </code>. For Svelte 3 or 4 keep <code>svelte-contextmenu@1.0.3</code>.
</p>
<h2 id="menu"><a href="#menu">Your first menu</a></h2>
<Code code={example} />
<p>
  Render children during SSR. Access the handle inside an event or onMount after hydration. Use a visible
  button for touch and keyboard input.
</p>
<a href={base + '/playground/'}>Open playground →</a>
