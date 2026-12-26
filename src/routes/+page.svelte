<script lang="ts">
  import { base } from '$app/paths';
  import Example from '../site/Example.svelte';
  import Copy from '../site/Copy.svelte';
</script>

<h1>svelte-contextmenu</h1>
<p>Build context menus and anchored dropdowns with Svelte 5 components or item data.</p>
<div class="install">
  <code>npm install svelte-contextmenu@next</code>
  <Copy value="npm install svelte-contextmenu@next" />
</div>
<h2>Try a file action</h2>
<p>Right-click a file or press Actions. Changes stay in this preview.</p>
<Example />
<a href={base + '/docs/'}>Read the docs →</a>
