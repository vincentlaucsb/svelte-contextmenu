<script lang="ts">
  import Example from '../../../site/Example.svelte';
  import { examples } from '../../../site/model.js';
</script>

<h1>Examples</h1>
<p>
  Right-click a file or activate its button. Try the final example near the bottom of your viewport to see the
  menu flip.
</p>
{#each examples as [name, options], i}
  <h2 id={'example-' + i}><a href={'#example-' + i}>{name}</a></h2>
  <Example {options} edge={i === examples.length - 1} />
{/each}
