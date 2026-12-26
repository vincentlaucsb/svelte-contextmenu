<script lang="ts">
  import Example from '../../../site/Example.svelte';
  import { presets } from '../../../site/model.js';
</script>

<h1>Settings and styling</h1>
<p>
  Local settings replace the writable defaultSettings store. Set arrays before use or clone and reassign a
  local prop. For global edits call defaultSettings.set or update after mutation on the client. Avoid
  request-specific global writes during SSR.
</p>
<p>
  Push to Item.Class to extend or assign a new array to replace it. Menu.VisibleClass applies only while open.
  The default theme uses --ctx-menu-background, --ctx-menu-hover-bg, --ctx-menu-item-padding and
  --ctx-menu-divider-color.
</p>
<p>
  Choose a preset in the playground to switch styles. Bootstrap requires npm install bootstrap@5. Import
  popright/styles.css for the Popright preset. Here each stylesheet is scoped to its own portalled menus.
</p>
{#each presets as preset}
  <h2 id={preset}><a href={'#' + preset}>{preset}</a></h2>
  <Example options={{ preset }} />
{/each}
